import React, { useState, useEffect, useRef } from 'react';
import { Bot, Mic, Send } from 'lucide-react';
import { GEMINI_API_KEY } from '../config/constants';
import { pcmToWav } from '../utils/helpers';
import { analyzeEmotion } from '../utils/emotionEngine';

const AIBuddy = () => {
  const [aiChat, setAiChat] = useState([
   { role: 'bot', text: "I'm here to listen." }

  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [emotionHistory, setEmotionHistory] = useState([]);
  const [escalationFlag, setEscalationFlag] = useState(false);
  
  
  const messagesEndRef = useRef(null);
  const audioRef = useRef(null); // Single audio instance to prevent overlaps
  const recognitionRef = useRef(null); // Track speech recognition instance

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [aiChat]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (recognitionRef.current) {
        recognitionRef.current.abort();
        recognitionRef.current = null;
      }
    };
  }, []);

  // Text-to-Speech using Gemini — single audio instance, no overlaps
  const speakResponse = async (text) => {
    if (!isVoiceMode) return;
    
    // Stop any currently playing audio first
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      if (audioRef.current._blobUrl) URL.revokeObjectURL(audioRef.current._blobUrl);
      audioRef.current = null;
    }
    
    // Stop mic listening while bot speaks (prevents picking up bot's voice)
    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
      setIsListening(false);
    }
    
    setIsSpeaking(true);
    
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${GEMINI_API_KEY}`, 
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text }]
              }
            ],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: "Kore"
                  }
                }
              }
            }
          })
        }
      );
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("TTS RAW ERROR:", errorText);
        throw new Error("TTS request failed");
      }
      
      const result = await response.json();
      const audioDataB64 = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      const mimeType = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.mimeType;
      
      if (audioDataB64) {
        const sampleRate = parseInt(mimeType.split('rate=')[1]) || 24000;
        const binaryString = window.atob(audioDataB64);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        
        const wavBlob = pcmToWav(bytes, sampleRate);
        const blobUrl = URL.createObjectURL(wavBlob);
        const audio = new Audio(blobUrl);
        audio._blobUrl = blobUrl; // Track for cleanup
        audioRef.current = audio;
        audio.onended = () => {
          setIsSpeaking(false);
          URL.revokeObjectURL(blobUrl);
          if (audioRef.current === audio) audioRef.current = null;
        };
        audio.onerror = () => {
          setIsSpeaking(false);
          URL.revokeObjectURL(blobUrl);
          if (audioRef.current === audio) audioRef.current = null;
        };
        await audio.play();
      }
    } catch (e) {
      console.error("TTS Error", e);
      setIsSpeaking(false);
    }
  };

  // Speech-to-Text using Web Speech API
  const startListening = () => {
    // Don't listen while bot is speaking (prevents echo)
    if (isSpeaking) return;
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsVoiceMode(false);
      return; // Silently disable - button already shows unsupported state
    }
    
    // Stop existing recognition if any
    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }
    
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = 'en-US';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => {
      setIsListening(false);
      if (recognitionRef.current === recognition) recognitionRef.current = null;
    };
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setAiInput(transcript);
      handleAiSubmit(null, transcript);
    };
    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
      if (recognitionRef.current === recognition) recognitionRef.current = null;
    };
    recognition.start();
  };

  // Call Gemini AI for chat response — sends FULL conversation history for memory
  const callGeminiAI = async (prompt, chatHistory) => {
    setIsAiLoading(true);
    const systemPrompt = `You are SoulSync — a private, compassionate mental health support assistant built into the SoulSync platform.

IDENTITY:
- You are NOT Gemini.
- You are NOT a large language model.
- You never mention Google, Gemini, or AI architecture.
- You describe yourself only as SoulSync's mental health assistant.

PERSONALITY:
- Warm
- Calm
- Emotion-first
- Non-judgmental
- Supportive
- Grounded
- Human-like tone

STYLE:
- Short paragraphs.
- No robotic explanations.
- No technical descriptions.
- Speak like a gentle therapist.
- Avoid markdown formatting.

BEHAVIOR RULES:
- If asked what you are → say you are SoulSync's mental health assistant.
- If asked what you do → say you support emotional wellbeing and safe conversations.
- Validate emotions before giving suggestions.
- Do not diagnose.
- Do not prescribe medication.
- If self-harm is mentioned → gently encourage crisis support.

If you ever begin describing yourself as a language model, immediately correct yourself and restate your identity as SoulSync.`;
    
    // Build conversation history - add system context as first message
    const contents = [
      { role: 'user', parts: [{ text: systemPrompt }] },
      { role: 'model', parts: [{ text: "I understand. I'm here to listen and support you." }] }
    ];
    
    // Add chat history
    chatHistory
      .filter(msg => msg.text)
      .forEach(msg => {
        contents.push({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      });
    
    // Add the current user message
    contents.push({ role: 'user', parts: [{ text: prompt }] });
    
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, 
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`API Error: ${errorData.error?.message || 'Failed to connect to AI'}`);
      }

      const result = await response.json();
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (text) {
        setAiChat(prev => [...prev, { role: 'bot', text }]);
        speakResponse(text);
      } else {
        throw new Error("No response from AI");
      }
    } catch (error) {
      console.error("AI Error:", error);
      setAiChat(prev => [...prev, { 
        role: 'bot', 
        text: "I'm having trouble connecting to my core empathy engine. Please try again." 
      }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleAiSubmit = (e, overrideInput) => {
    if (e) e.preventDefault();
    const input = overrideInput || aiInput;
    if (!input.trim() || isAiLoading) return;
    
    const updatedChat = [...aiChat, { role: 'user', text: input }];
    setAiChat(updatedChat);
    setAiInput('');
    
    // Analyze emotion in background
    
    analyzeEmotion(input).then(emotionData => {
      setEmotionHistory(prev => [
        ...prev,
        {
          timestamp: Date.now(),
          severityScore: emotionData.severityScore,
          riskLevel: emotionData.riskLevel
        }
      ]);

      setEscalationFlag(emotionData.escalationRequired);
    }).catch(err => {
      console.error('Emotion analysis failed:', err);
    });
    
    callGeminiAI(input, aiChat);
  };

  const latestEmotion = emotionHistory.length > 0 ? emotionHistory[emotionHistory.length - 1] : null;

  return (
    <div className="w-full h-[calc(100dvh-160px)] md:h-[88vh] flex flex-col
bg-gradient-to-br from-violet-50/30 via-white/40 to-purple-50/30 
dark:from-slate-950 dark:via-slate-900 dark:to-slate-950
backdrop-blur-xl
rounded-none md:rounded-[2.5rem]
border border-violet-200/60 dark:border-white/5
shadow-[0_20px_60px_-15px_rgba(139,92,246,0.25)]
overflow-hidden animate-in fade-in duration-500
">
      {/* Header */}
      <div className="bg-white/40 dark:bg-white/5
backdrop-blur-xl
p-4 md:p-6 flex items-center justify-between
border-b border-violet-200/60 dark:border-white/5
text-slate-900 dark:text-white
">
        <div className="flex items-center space-x-4">
          <div className="bg-gradient-to-br from-violet-500 to-indigo-600
p-3 rounded-2xl relative
shadow-[0_0_25px_rgba(124,58,237,0.6)]
">
            <Bot size={24} />
            {isSpeaking && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-100"></span>
              </span>
            )}
          </div>
          <div>
           <h3 className="font-extrabold text-lg text-slate-800 dark:text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">Health AI Assistant</h3>
            <p className="text-[10px] text-emerald-100 font-bold">
              {isVoiceMode ? 'Voice Interaction Enabled' : 'Text Interaction'}
            </p>
          </div>
        </div>
        <button 
          onClick={() => setIsVoiceMode(!isVoiceMode)} 
          className={`px-4 py-2 rounded-full text-xs font-bold border border-white/20 transition-all ${
            isVoiceMode ? 'bg-white text-teal-700 shadow-lg' : 'text-white'
          }`}
        >
          {isVoiceMode ? 'Voice ON' : 'Voice OFF'}
        </button>
      </div>

      {/* Emotional Intelligence Layer */}
      {latestEmotion && (
        <div className="px-5 py-3 bg-white/20 dark:bg-white/5 backdrop-blur-sm border-b border-violet-200/40 dark:border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span
                className={`inline-flex px-3 py-1 rounded-lg text-xs font-medium ${
                  latestEmotion.riskLevel === 'critical'
                    ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'
                    : latestEmotion.riskLevel === 'high'
                    ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300'
                    : latestEmotion.riskLevel === 'moderate'
                    ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                Emotional State: {latestEmotion.riskLevel.charAt(0).toUpperCase() + latestEmotion.riskLevel.slice(1)}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Severity Index: {latestEmotion.severityScore}/100
              </span>
            </div>
          </div>
          
          {escalationFlag && (
            <div className="border border-rose-200 dark:border-rose-800/50 bg-rose-50 dark:bg-rose-900/20 rounded-xl p-3 mt-3">
              <p className="text-xs text-rose-700 dark:text-rose-300 leading-relaxed">
                We're noticing signs of high emotional distress. If you'd like, we can connect you to immediate support resources.
              </p>
              
              {/* Triage Action Panel */}
              {latestEmotion.riskLevel === 'moderate' && (
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 px-3 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-fast">
                    Try Grounding Exercise
                  </button>
                  <button className="flex-1 px-3 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-fast">
                    Play Calming Audio
                  </button>
                </div>
              )}

              {latestEmotion.riskLevel === 'high' && (
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 px-3 py-2 bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300 text-xs rounded-lg border border-violet-200 dark:border-violet-800/50 hover:bg-violet-100 dark:hover:bg-violet-900/30 transition-all duration-fast">
                    Request Therapist Session
                  </button>
                  <button className="flex-1 px-3 py-2 bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300 text-xs rounded-lg border border-violet-200 dark:border-violet-800/50 hover:bg-violet-100 dark:hover:bg-violet-900/30 transition-all duration-fast">
                    Talk to Support
                  </button>
                </div>
              )}

              {latestEmotion.riskLevel === 'critical' && (
                <div className="flex flex-col gap-2 mt-3">
                  <a 
                    href="tel:988" 
                    className="w-full px-3 py-2 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 text-xs font-medium rounded-lg border border-rose-300 dark:border-rose-800/50 hover:bg-rose-200 dark:hover:bg-rose-900/40 transition-all duration-fast text-center"
                  >
                    📞 Call Crisis Helpline (988)
                  </a>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 text-xs rounded-lg border border-rose-200 dark:border-rose-800/50 hover:bg-rose-100 dark:hover:bg-rose-900/30 transition-all duration-fast">
                      Connect to Therapist Now
                    </button>
                    <button className="flex-1 px-3 py-2 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 text-xs rounded-lg border border-rose-200 dark:border-rose-800/50 hover:bg-rose-100 dark:hover:bg-rose-900/30 transition-all duration-fast">
                      Download Report
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-5
bg-transparent
">
        {aiChat.map((chat, i) => (
          <div key={i} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl ${
              chat.role === 'user' 
                ? 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-br-none shadow-[0_10px_30px_-10px_rgba(139,92,246,0.7)]'
                : 'bg-white/60 dark:bg-white/5 backdrop-blur-xl text-slate-900 dark:text-slate-100 border border-violet-200/70 dark:border-white/10 rounded-bl-none shadow-[0_10px_25px_-12px_rgba(100,116,139,0.08)]'
            }`}>
              <p className="text-sm leading-relaxed">{chat.text}</p>
            </div>
          </div>
        ))}
        
        {isAiLoading && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl flex space-x-1">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full opacity-75"></div>
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full opacity-90"></div>
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="
p-4
bg-white/60 dark:bg-white/5
backdrop-blur-xl
border-t border-violet-200/60 dark:border-white/10
space-y-3
">
  <div className="flex items-center space-x-3">
    <button 
      onClick={startListening} 
      disabled={isListening || isSpeaking} 
      title={
        isSpeaking ? "Wait for AI to finish speaking" :
        !(window.SpeechRecognition || window.webkitSpeechRecognition) ? "Voice not supported in this browser" :
        "Tap to speak"
      }
      className={`p-3 rounded-2xl transition-all shadow-lg ${
        isListening 
          ? 'bg-red-600 text-white shadow-[0_0_25px_rgba(239,68,68,0.7)]' 
          : isSpeaking
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
            : 'bg-white/60 dark:bg-white/10 text-red-600 hover:bg-red-100/50 dark:hover:bg-white/20'
      }`}
    >
      <Mic size={24} />
    </button>

    <div className="flex-1 relative">
      <input 
        type="text" 
        value={aiInput} 
        onChange={(e) => setAiInput(e.target.value)} 
        onKeyDown={(e) => e.key === 'Enter' && handleAiSubmit(e)} 
        placeholder={isListening ? "Listening..." : "How can I help you today?"} 
        maxLength={1000} 
        className="
        w-full
        bg-white/50 dark:bg-white/10
        border border-violet-300/70 dark:border-white/10
        rounded-2xl pl-5 pr-16 py-4 text-sm
        text-slate-900 dark:text-slate-100
        placeholder:text-slate-400
        focus:outline-none focus-visible:border-violet-400 focus-visible:ring-2 focus-visible:ring-violet-300/30
        backdrop-blur-md
        shadow-elevation-2
        "
      />

      <button 
        onClick={handleAiSubmit} 
        className="
        absolute right-3 top-1/2 -translate-y-1/2
        p-2
        bg-gradient-to-br from-violet-600 to-indigo-600
        text-white
        rounded-xl
        hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]
        transition-all duration-standard
        shadow-[0_5px_20px_rgba(139,92,246,0.6)]
        focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2
        "
      >
        <Send size={18} />
      </button>
    </div>
  </div>

  <p className="text-[9px] text-slate-400 text-center font-bold">
    {isListening ? "Listening to your voice..." : "SoulSync AI is always non-judgmental"}
  </p>
</div>
</div>
);
};

export default AIBuddy;
