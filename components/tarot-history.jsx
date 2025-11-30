'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TarotCard } from './tarot-card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { getHistory, updateHistoryNote, clearHistory } from '@/lib/cache-service';
import { formatDate, formatRelativeTime } from '@/lib/utils';
import { History, Trash2, Edit2, Save, X, Clock, BookOpen, Sparkles } from 'lucide-react';

export function TarotHistory() {
  const [history, setHistory] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editNote, setEditNote] = useState('');
  
  useEffect(() => {
    const loadHistory = () => {
      const h = getHistory();
      setHistory(h);
    };
    
    loadHistory();
    // Refresh every 5 seconds in case history changes
    const interval = setInterval(loadHistory, 5000);
    return () => clearInterval(interval);
  }, []);
  
  const handleEditNote = (index, currentNote) => {
    setEditingIndex(index);
    setEditNote(currentNote || '');
  };
  
  const handleSaveNote = (index) => {
    updateHistoryNote(index, editNote);
    setEditingIndex(null);
    setEditNote('');
    // Reload history
    setHistory(getHistory());
  };
  
  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      clearHistory();
      setHistory([]);
    }
  };
  
  if (history.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-3xl p-12 border border-white/20 dark:border-gray-700/20 shadow-2xl text-center max-w-md"
        >
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full blur-xl opacity-30"></div>
            <div className="relative w-20 h-20 mx-auto rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-400/30">
              <History className="w-10 h-10 text-purple-300" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">No History Yet</h3>
          <p className="text-purple-200/80">
            Start drawing cards to see your tarot reading history here. Your journey begins with a single card.
          </p>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full blur-xl opacity-50"></div>
            <div className="relative backdrop-blur-xl bg-white/10 rounded-full p-4 border border-purple-400/30">
              <BookOpen className="w-12 h-12 text-purple-300" />
            </div>
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent mb-4">
          YOUR TAROT HISTORY
        </h1>
        <div className="flex items-center justify-center gap-2 text-purple-300/80 mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-400"></div>
          <Clock className="w-5 h-5" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-400"></div>
        </div>
        <p className="text-lg text-purple-200/80 max-w-2xl mx-auto">
          Your journey through the cards. Each reading tells a story.
        </p>
      </motion.div>
      
      {/* Header Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between backdrop-blur-xl bg-white/10 rounded-2xl p-4 border border-white/20 shadow-xl"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-purple-300" />
          <span className="text-purple-200 font-medium">
            {history.length} {history.length === 1 ? 'Reading' : 'Readings'}
          </span>
        </div>
        <Button 
          variant="outline" 
          onClick={handleClearHistory}
          className="backdrop-blur-xl bg-red-500/10 border-red-400/30 text-red-300 hover:bg-red-500/20"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Clear History
        </Button>
      </motion.div>
      
      {/* History Timeline */}
      <div className="space-y-6">
        {history.map((entry, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.05, type: "spring" }}
            className="relative"
          >
            {/* Timeline Line */}
            {index < history.length - 1 && (
              <div className="absolute left-8 top-24 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/30 to-transparent"></div>
            )}
            
            {/* Timeline Dot */}
            <div className="absolute left-6 top-6 w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 border-2 border-white/20 shadow-lg"></div>
            
            {/* Card */}
            <div className="ml-12">
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-2xl blur opacity-50"></div>
                
                {/* Glass Card */}
                <div className="relative backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-2xl p-6 border border-white/20 dark:border-gray-700/20 shadow-xl">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Card Image */}
                    <div className="flex-shrink-0">
                      <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                        <div className="relative">
                          <TarotCard card={entry.card} size="md" link={true} />
                        </div>
                      </div>
                    </div>
                    
                    {/* Card Details */}
                    <div className="flex-1 space-y-4">
                      {/* Header */}
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="text-2xl font-bold text-white">{entry.card?.name}</h3>
                          <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 whitespace-nowrap">
                            {entry.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-purple-200/70 text-sm">
                          <Clock className="w-4 h-4" />
                          <span>{formatDate(entry.date)}</span>
                          <span>•</span>
                          <span>{formatRelativeTime(entry.date)}</span>
                        </div>
                      </div>
                      
                      {/* Meaning */}
                      {entry.card?.meaning_up && (
                        <div className="backdrop-blur-xl bg-white/5 rounded-xl p-4 border border-white/10">
                          <p className="text-purple-100/90 leading-relaxed">
                            {entry.card.meaning_up}
                          </p>
                        </div>
                      )}
                      
                      {/* Personal Note */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-sm font-medium text-purple-200 flex items-center gap-2">
                            <BookOpen className="w-4 h-4" />
                            Personal Note
                          </label>
                          {editingIndex !== index && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditNote(index, entry.note)}
                              className="backdrop-blur-xl bg-white/5 border border-white/10 text-purple-200 hover:bg-white/10"
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                        {editingIndex === index ? (
                          <div className="space-y-3">
                            <Input
                              value={editNote}
                              onChange={(e) => setEditNote(e.target.value)}
                              placeholder="Add your thoughts..."
                              className="backdrop-blur-xl bg-white/10 border-white/20 text-white placeholder:text-purple-200/50"
                            />
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                onClick={() => handleSaveNote(index)}
                                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-0"
                              >
                                <Save className="w-4 h-4 mr-1" />
                                Save
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingIndex(null)}
                                className="backdrop-blur-xl bg-white/5 border-white/10 text-purple-200 hover:bg-white/10"
                              >
                                <X className="w-4 h-4 mr-1" />
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="backdrop-blur-xl bg-white/5 rounded-xl p-4 border border-white/10 min-h-[3rem]">
                            <p className="text-sm text-purple-100/80">
                              {entry.note || (
                                <span className="text-purple-200/50 italic">
                                  No note added. Click edit to add your thoughts.
                                </span>
                              )}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

