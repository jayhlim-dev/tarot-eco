'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TarotCard } from './tarot-card';
import { getAllCards } from '@/lib/tarot-api';
import { shuffleArray } from '@/lib/tarot-draw';

export function SuggestedCards({ currentCard, count = 4 }) {
  const [suggested, setSuggested] = useState([]);
  
  useEffect(() => {
    const loadSuggestions = async () => {
      try {
        const allCards = await getAllCards();
        // Filter out current card
        const filtered = allCards.filter(
          card => card.name?.toLowerCase() !== currentCard?.name?.toLowerCase()
        );
        // Shuffle and take count
        const shuffled = shuffleArray(filtered);
        setSuggested(shuffled.slice(0, count));
      } catch (error) {
        console.error('Error loading suggested cards:', error);
      }
    };
    
    if (currentCard) {
      loadSuggestions();
    }
  }, [currentCard, count]);
  
  if (suggested.length === 0) return null;
  
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold">You may also like</h3>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {suggested.map((card, index) => (
          <motion.div
            key={card.name || index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex-shrink-0"
          >
            <TarotCard card={card} size="md" link={true} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

