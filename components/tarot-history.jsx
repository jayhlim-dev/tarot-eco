'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TarotCard } from './tarot-card';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { getHistory, updateHistoryNote, clearHistory } from '@/lib/cache-service';
import { formatDate, formatRelativeTime } from '@/lib/utils';
import { History, Trash2, Edit2, Save, X } from 'lucide-react';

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
      <Card>
        <CardContent className="py-12 text-center">
          <History className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500 dark:text-gray-400">
            No cards drawn yet. Start drawing cards to see your history here.
          </p>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-6 h-6" />
          <h2 className="text-2xl font-bold">Your Tarot History</h2>
        </div>
        <Button variant="outline" onClick={handleClearHistory}>
          <Trash2 className="w-4 h-4 mr-2" />
          Clear History
        </Button>
      </div>
      
      <div className="space-y-4">
        {history.map((entry, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <TarotCard card={entry.card} size="md" link={true} />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{entry.card?.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(entry.date)} • {formatRelativeTime(entry.date)}
                      </p>
                      <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold rounded bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300">
                        {entry.type}
                      </span>
                    </div>
                    
                    {entry.card?.meaning_up && (
                      <p className="text-gray-600 dark:text-gray-400">
                        {entry.card.meaning_up}
                      </p>
                    )}
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Personal Note:</label>
                        {editingIndex !== index && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditNote(index, entry.note)}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                      {editingIndex === index ? (
                        <div className="space-y-2">
                          <Input
                            value={editNote}
                            onChange={(e) => setEditNote(e.target.value)}
                            placeholder="Add your thoughts..."
                          />
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleSaveNote(index)}>
                              <Save className="w-4 h-4 mr-1" />
                              Save
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingIndex(null)}
                            >
                              <X className="w-4 h-4 mr-1" />
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-600 dark:text-gray-400 min-h-[2rem]">
                          {entry.note || 'No note added. Click edit to add one.'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

