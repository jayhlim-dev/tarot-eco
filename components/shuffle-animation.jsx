'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TarotCard } from './tarot-card';
import { shuffleDeck } from '@/lib/tarot-draw';

export function ShuffleAnimation({ onComplete, cardCount = 12 }) {
  const [cards, setCards] = useState([]);
  const [shuffling, setShuffling] = useState(true);
  const [selectedCard, setSelectedCard] = useState(null);
  
  useEffect(() => {
    const performShuffle = async () => {
      const deck = await shuffleDeck();
      const displayCards = deck.slice(0, cardCount);
      setCards(displayCards);
      
      // Shuffle animation duration
      setTimeout(() => {
        setShuffling(false);
        // Select random card
        const randomIndex = Math.floor(Math.random() * displayCards.length);
        setSelectedCard(displayCards[randomIndex]);
        
        // Callback after selection
        setTimeout(() => {
          if (onComplete) {
            onComplete(displayCards[randomIndex]);
          }
        }, 1000);
      }, 3000);
    };
    
    performShuffle();
  }, [cardCount, onComplete]);
  
  // Haptic feedback (if supported)
  const triggerHaptic = () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };
  
  useEffect(() => {
    if (shuffling) {
      const interval = setInterval(triggerHaptic, 200);
      return () => clearInterval(interval);
    }
  }, [shuffling]);
  
  return (
    <div className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
      <AnimatePresence>
        {shuffling ? (
          <motion.div
            key="shuffling"
            className="relative w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {cards.map((card, index) => (
              <motion.div
                key={index}
                className="absolute"
                style={{
                  left: '50%',
                  top: '50%',
                  x: '-50%',
                  y: '-50%'
                }}
                animate={{
                  x: [
                    '-50%',
                    `${(Math.random() - 0.5) * 400}px`,
                    `${(Math.random() - 0.5) * 400}px`,
                    '-50%'
                  ],
                  y: [
                    '-50%',
                    `${(Math.random() - 0.5) * 400}px`,
                    `${(Math.random() - 0.5) * 400}px`,
                    '-50%'
                  ],
                  rotate: [
                    0,
                    Math.random() * 360,
                    Math.random() * 360,
                    0
                  ],
                  scale: [1, 0.8, 1.2, 1],
                  zIndex: [1, 10, 1, 1]
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  delay: index * 0.1,
                  ease: 'easeInOut'
                }}
              >
                <div className="w-24 h-40">
                  <TarotCard card={card} size="sm" link={false} />
                </div>
              </motion.div>
            ))}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
                Shuffling...
              </p>
            </motion.div>
          </motion.div>
        ) : selectedCard ? (
          <motion.div
            key="selected"
            initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="flex flex-col items-center gap-4"
          >
            <div className="text-center mb-4">
              <p className="text-2xl font-bold mb-2">Your Card</p>
            </div>
            <TarotCard card={selectedCard} size="xl" link={false} />
            <p className="text-xl font-semibold">{selectedCard.name}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

