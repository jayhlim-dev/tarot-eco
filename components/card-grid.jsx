'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TarotCard } from './tarot-card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Search, Filter, Sparkles } from 'lucide-react';

export function CardGrid({ cards = [] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all'); // all, major, minor
  
  const filteredCards = useMemo(() => {
    let filtered = cards;
    
    // Filter by type
    if (filter === 'major') {
      filtered = filtered.filter(card => 
        !card.suit || card.suit.toLowerCase() === 'major arcana' || card.type?.toLowerCase() === 'major arcana'
      );
    } else if (filter === 'minor') {
      filtered = filtered.filter(card => 
        card.suit && card.suit.toLowerCase() !== 'major arcana' && card.type?.toLowerCase() !== 'major arcana'
      );
    }
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(card =>
        card.name?.toLowerCase().includes(query) ||
        card.meaning_up?.toLowerCase().includes(query) ||
        card.meaning_rev?.toLowerCase().includes(query) ||
        card.suit?.toLowerCase().includes(query)
      );
    }
    
    // Sort alphabetically
    return filtered.sort((a, b) => {
      const nameA = a.name?.toLowerCase() || '';
      const nameB = b.name?.toLowerCase() || '';
      return nameA.localeCompare(nameB);
    });
  }, [cards, searchQuery, filter]);
  
  return (
    <div className="space-y-6">
      {/* Search and Filter - Glass Design */}
      <div className="backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-2xl p-6 border border-white/20 dark:border-gray-700/20 shadow-xl">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search Bar */}
          <div className="relative flex-1">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-xl blur opacity-50"></div>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300 w-5 h-5 z-10" />
              <Input
                type="text"
                placeholder="Search cards by name or meaning..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 border-white/20 dark:border-gray-700/20 text-white placeholder:text-purple-200/50 focus:border-purple-400/50"
              />
            </div>
          </div>
          
          {/* Filter Buttons */}
          <div className="flex gap-2">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              className={`flex items-center gap-2 ${
                filter === 'all'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-0'
                  : 'backdrop-blur-xl bg-white/10 border-white/20 text-purple-200 hover:bg-white/20'
              }`}
            >
              <Filter className="w-4 h-4" />
              All
            </Button>
            <Button
              variant={filter === 'major' ? 'default' : 'outline'}
              onClick={() => setFilter('major')}
              className={`${
                filter === 'major'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-0'
                  : 'backdrop-blur-xl bg-white/10 border-white/20 text-purple-200 hover:bg-white/20'
              }`}
            >
              Major Arcana
            </Button>
            <Button
              variant={filter === 'minor' ? 'default' : 'outline'}
              onClick={() => setFilter('minor')}
              className={`${
                filter === 'minor'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-0'
                  : 'backdrop-blur-xl bg-white/10 border-white/20 text-purple-200 hover:bg-white/20'
              }`}
            >
              Minor Arcana
            </Button>
          </div>
        </div>
        
        {/* Results count */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 text-purple-200/80">
            <Sparkles className="w-4 h-4" />
            <p className="text-sm">
              Showing <span className="font-semibold text-purple-300">{filteredCards.length}</span> of <span className="font-semibold text-purple-300">{cards.length}</span> cards
            </p>
          </div>
        </div>
      </div>
      
      {/* Cards Grid */}
      {filteredCards.length > 0 ? (
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {filteredCards.map((card, index) => (
            <motion.div
              key={card.name || index}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.02, type: "spring" }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group"
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative">
                <TarotCard card={card} size="default" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-2xl p-12 border border-white/20 dark:border-gray-700/20 shadow-xl text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-purple-500/20 flex items-center justify-center">
              <Search className="w-8 h-8 text-purple-300" />
            </div>
            <p className="text-purple-200/80 text-lg">
              No cards found matching your search.
            </p>
            <p className="text-purple-200/60 text-sm">
              Try adjusting your filters or search terms.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

