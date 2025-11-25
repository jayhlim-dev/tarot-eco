'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TarotCard } from './tarot-card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Search, Filter } from 'lucide-react';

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
      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Search cards by name or meaning..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            className="flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            All
          </Button>
          <Button
            variant={filter === 'major' ? 'default' : 'outline'}
            onClick={() => setFilter('major')}
          >
            Major Arcana
          </Button>
          <Button
            variant={filter === 'minor' ? 'default' : 'outline'}
            onClick={() => setFilter('minor')}
          >
            Minor Arcana
          </Button>
        </div>
      </div>
      
      {/* Results count */}
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Showing {filteredCards.length} of {cards.length} cards
      </p>
      
      {/* Grid */}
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.02 }}
            >
              <TarotCard card={card} size="default" />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No cards found matching your search.
          </p>
        </div>
      )}
    </div>
  );
}

