import React, { useState, useEffect } from 'react';
import { ref, push, onValue, set } from 'firebase/database';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { BookOpen, Plus, Calendar, Sparkles } from 'lucide-react';
import { generateEmbedding } from '../utils/embeddingEngine';

const JournalPage = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [mode, setMode] = useState('view');
  const [entries, setEntries] = useState([]);
  const [currentEntry, setCurrentEntry] = useState({ title: '', content: '', mood: '' });

  useEffect(() => {
    if (!user?.id) return;

    const entriesRef = ref(db, `journals/${user.id}`);
    const unsubscribe = onValue(entriesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const entriesList = Object.entries(data).map(([id, entry]) => ({
          id,
          ...entry
        })).sort((a, b) => b.timestamp - a.timestamp);
        setEntries(entriesList);
      } else {
        setEntries([]);
      }
    });

    return () => unsubscribe();
  }, [user?.id]);

  const handleSaveEntry = async () => {
    if (!user?.id || !currentEntry.content.trim()) {
      toast.error('Please write something 💭');
      return;
    }

    toast.info('Analyzing your entry... ✨');

    // Generate embedding from journal content
    const embedding = await generateEmbedding(currentEntry.content);

    const entriesRef = ref(db, `journals/${user.id}`);
    const newEntry = {
      title: currentEntry.title || 'Untitled',
      content: currentEntry.content,
      mood: currentEntry.mood || 'neutral',
      timestamp: Date.now(),
      analyzed: !!embedding
    };

    await push(entriesRef, newEntry);

    // Store/update user's embedding for matching (if successfully generated)
    if (embedding) {
      const embeddingRef = ref(db, `userEmbeddings/${user.id}`);
      await set(embeddingRef, {
        embedding: embedding,
        lastUpdated: Date.now(),
        entryCount: entries.length + 1
      });
    }
    
    setCurrentEntry({ title: '', content: '', mood: '' });
    setMode('view');
    toast.success(embedding ? 'Entry saved & analyzed ✨' : 'Entry saved!');
  };

  const moods = [
    { value: 'happy', emoji: '😊', label: 'Happy', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
    { value: 'calm', emoji: '😌', label: 'Calm', color: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400' },
    { value: 'anxious', emoji: '😰', label: 'Anxious', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' },
    { value: 'sad', emoji: '😢', label: 'Sad', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
    { value: 'neutral', emoji: '😐', label: 'Neutral', color: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300' },
  ];

  if (mode === 'write') {
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in-50 duration-500">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Sparkles className="text-violet-500" size={28} />
            New Entry
          </h2>
          <button
            onClick={() => setMode('view')}
            className="px-4 py-2 text-sm bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
          >
            Cancel
          </button>
        </div>

        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl p-6 border border-violet-200/60 dark:border-violet-800/50 shadow-elevation-2">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">How are you feeling?</label>
          <div className="flex flex-wrap gap-2">
            {moods.map(mood => (
              <button
                key={mood.value}
                onClick={() => setCurrentEntry({ ...currentEntry, mood: mood.value })}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  currentEntry.mood === mood.value
                    ? `${mood.color} scale-105 shadow-md`
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:scale-105'
                }`}
              >
                <span className="mr-2">{mood.emoji}</span>
                {mood.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl p-6 border border-violet-200/60 dark:border-violet-800/50 shadow-elevation-2 space-y-4">
          <input
            type="text"
            placeholder="Entry Title (optional)"
            value={currentEntry.title}
            onChange={(e) => setCurrentEntry({ ...currentEntry, title: e.target.value })}
            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-violet-200/60 dark:border-violet-800/50 rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <textarea
            placeholder="What's on your mind today?..."
            value={currentEntry.content}
            onChange={(e) => setCurrentEntry({ ...currentEntry, content: e.target.value })}
            rows={12}
            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-violet-200/60 dark:border-violet-800/50 rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
          />
          <button
            onClick={handleSaveEntry}
            className="w-full py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Save Entry ✨
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in-50 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <BookOpen className="text-violet-500" size={28} />
          My Journal
        </h2>
        <button
          onClick={() => setMode('write')}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <Plus size={20} />
          New Entry
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl p-12 border border-violet-200/60 dark:border-violet-800/50 shadow-elevation-2 text-center">
          <BookOpen size={64} className="mx-auto mb-4 text-violet-400 opacity-50" />
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">Start Your Journey</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Your journal entries will help us find peers with similar experiences</p>
          <button
            onClick={() => setMode('write')}
            className="px-6 py-3 bg-violet-600 text-white rounded-xl font-bold hover:bg-violet-700 transition-colors"
          >
            Write First Entry
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map(entry => (
            <div
              key={entry.id}
              className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl p-6 border border-violet-200/60 dark:border-violet-800/50 shadow-elevation-2 hover:shadow-elevation-3 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{entry.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </span>
                    {entry.mood && (
                      <span className={`px-2 py-1 rounded-full font-medium ${moods.find(m => m.value === entry.mood)?.color}`}>
                        {moods.find(m => m.value === entry.mood)?.emoji} {entry.mood}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{entry.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JournalPage;
