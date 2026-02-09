import React, { useState, useEffect, useRef } from 'react';
import { Bot, Mic, Send } from 'lucide-react';
import { GEMINI_API_KEY } from '../config/constants';
import { pcmToWav } from '../utils/helpers';

const AIBuddy = () => {
  const [aiChat, setAiChat] = useState([
    { role: 'bot', text: 'Hello. I am your SoulSync Health AI. How are you feeling today?' }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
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
            contents: [{ parts: [{ text: `Say warmly and empathetically: ${text}` }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
            }
          })
        }
      );
      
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
    const systemPrompt = "You are an empathetic Healthcare AI Support specialist for SoulSync. Tone: Calm, supportive, kind. Responses: Concise. Safety: If self-harm is mentioned, provide help links immediately. Remember context from the conversation.";
    
    // Build conversation history for Gemini multi-turn format
    const contents = chatHistory
      .filter(msg => msg.text) // skip empty
      .map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));
    
    // Add the current user message
    contents.push({ role: 'user', parts: [{ text: prompt }] });
    
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${GEMINI_API_KEY}`, 
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents,
            systemInstruction: { parts: [{ text: systemPrompt }] }
          })
        }
      );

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
    callGeminiAI(input, aiChat);
  };

  return (
    <div className="max-w-3xl mx-auto h-[calc(75vh-60px)] md:h-[75vh] flex flex-col bg-white dark:bg-slate-800 rounded-xl md:rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-xl overflow-hidden animate-in slide-in-from-bottom-4">
      {/* Header */}
      <div className="bg-emerald-600 p-4 md:p-6 flex items-center justify-between text-white">
        <div className="flex items-center space-x-4">
          <div className="bg-white/20 p-3 rounded-2xl relative">
            <Bot size={24} />
            {isSpeaking && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-100"></span>
              </span>
            )}
          </div>
          <div>
            <h3 className="font-bold">Health AI Assistant</h3>
            <p className="text-[10px] text-emerald-100 font-bold uppercase tracking-widest">
              {isVoiceMode ? 'Voice Interaction Enabled' : 'Text Interaction'}
            </p>
          </div>
        </div>
        <button 
          onClick={() => setIsVoiceMode(!isVoiceMode)} 
          className={`px-4 py-2 rounded-full text-xs font-bold border border-white/20 transition-all ${
            isVoiceMode ? 'bg-white text-emerald-700 shadow-lg' : 'text-white'
          }`}
        >
          {isVoiceMode ? 'Voice ON' : 'Voice OFF'}
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50 dark:bg-slate-900/50">
        {aiChat.map((chat, i) => (
          <div key={i} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
              chat.role === 'user' 
                ? 'bg-slate-900 text-white rounded-br-none' 
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-bl-none'
            }`}>
              <p className="text-sm leading-relaxed">{chat.text}</p>
            </div>
          </div>
        ))}
        
        {isAiLoading && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl flex space-x-1">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 space-y-3">
        <div className="flex items-center space-x-3">
          <button 
            onClick={startListening} 
            disabled={isListening || isSpeaking} 
            title={
              isSpeaking ? "Wait for AI to finish speaking" :
              !(window.SpeechRecognition || window.webkitSpeechRecognition) ? "Voice not supported in this browser" :
              "Tap to speak"
            }
            className={`p-4 rounded-2xl transition-all shadow-lg ${
              isListening 
                ? 'bg-rose-500 text-white animate-pulse' 
                : isSpeaking
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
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
              className="w-full bg-slate-100 dark:bg-slate-700 border-none rounded-2xl px-5 py-4 text-sm text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 shadow-inner" 
            />
            <button 
              onClick={handleAiSubmit} 
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
        <p className="text-[9px] text-slate-400 text-center font-bold uppercase tracking-widest">
          {isListening ? "Listening to your voice..." : "SoulSync AI is always non-judgmental"}
        </p>
      </div>
    </div>
  );
};

export default AIBuddy;
