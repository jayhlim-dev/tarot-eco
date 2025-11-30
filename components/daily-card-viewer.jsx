'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TarotCard } from './tarot-card';
import { Button } from './ui/button';
import { getDailyCard, saveDailyCard, canDrawDailyCard } from '@/lib/cache-service';
import { drawCard } from '@/lib/tarot-draw';
import { getDailyGuidance } from '@/lib/daily-guidance';
import { formatDate } from '@/lib/utils';
import { Sparkles, Calendar, Sun, Lightbulb, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function DailyCardViewer() {
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [canDraw, setCanDraw] = useState(false);
  
  useEffect(() => {
    const cached = getDailyCard();
    if (cached) {
      setCard(cached);
    } else {
      setCanDraw(true);
    }
  }, []);
  
  const handleDraw = async () => {
    if (!canDrawDailyCard()) return;
    
    setLoading(true);
    try {
      const drawnCard = await drawCard();
      if (drawnCard) {
        setCard(drawnCard);
        saveDailyCard(drawnCard);
        setCanDraw(false);
      }
    } catch (error) {
      console.error('Error drawing card:', error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        {/* Glow Effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-3xl blur-xl opacity-30"></div>
        
        {/* Glass Card */}
        <div className="relative backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-3xl p-8 border border-white/20 dark:border-gray-700/20 shadow-2xl">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full blur-lg opacity-50"></div>
                <div className="relative p-3 rounded-full bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-400/30">
                  <Sparkles className="w-6 h-6 text-purple-300" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-white">Daily Tarot Card</h2>
            </div>
            <p className="text-purple-200/80">
              {card 
                ? `Your card for ${formatDate(new Date().toISOString())}`
                : 'Draw your daily card for guidance and insight'
              }
            </p>
          </div>
          <div>
          <AnimatePresence mode="wait">
            {card ? (
              <motion.div
                key="card"
                initial={{ opacity: 0, scale: 0.8, rotateY: -180 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 180 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {/* Card Display */}
                <div className="flex justify-center">
                  <TarotCard card={card} size="lg" link={false} />
                </div>
                
                {/* Daily Guidance */}
                {(() => {
                  const guidance = getDailyGuidance(card);
                  return (
                    <div className="space-y-6">
                      {/* Main Message */}
                      <div className="backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-2xl p-6 border border-white/20 dark:border-gray-700/20 shadow-xl">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500">
                            <Sun className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-2 text-white">
                              Your Day Ahead
                            </h3>
                            <p className="text-lg leading-relaxed text-purple-100/90">
                              {guidance.message}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* What to Expect */}
                      <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl p-6 border border-purple-400/30 shadow-xl">
                        <h4 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
                          <Sparkles className="w-5 h-5 text-purple-300" />
                          What to Expect Today
                        </h4>
                        <ul className="space-y-3">
                          {guidance.whatToExpect.map((item, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-start gap-3 text-purple-100/90"
                            >
                              <ArrowRight className="w-5 h-5 text-purple-300 flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Advice */}
                      <div className="backdrop-blur-xl bg-gradient-to-br from-amber-500/10 to-yellow-500/10 rounded-2xl p-6 border border-amber-400/30 shadow-xl">
                        <h4 className="text-lg font-bold mb-3 flex items-center gap-2 text-white">
                          <Lightbulb className="w-5 h-5 text-amber-300" />
                          Your Guidance
                        </h4>
                        <p className="text-purple-100/90 leading-relaxed">
                          {guidance.advice}
                        </p>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex gap-4 justify-center pt-4">
                        <Link href={`/deck/${card.name?.toLowerCase().replace(/\s+/g, '-')}`}>
                          <Button 
                            variant="outline" 
                            className="backdrop-blur-xl bg-white/10 border-white/20 text-purple-200 hover:bg-white/20"
                          >
                            View Full Card Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12 space-y-6"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full blur-xl opacity-30"></div>
                  <div className="relative w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-400/30">
                    <Calendar className="w-10 h-10 text-purple-300" />
                  </div>
                </div>
                <p className="text-purple-200/90 text-lg">
                  Ready to discover your daily guidance?
                </p>
                <Button
                  onClick={handleDraw}
                  disabled={loading || !canDraw}
                  size="lg"
                  className="mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-0 shadow-lg hover:shadow-purple-500/50 text-lg px-8 py-6"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                      Drawing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Draw Your Daily Card
                    </>
                  )}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </div>
      </motion.div>
      
      {card && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-2xl p-6 border border-white/20 dark:border-gray-700/20 shadow-xl text-center"
        >
          <p className="text-sm text-purple-200/70">
            You can draw a new card tomorrow. Check back for fresh guidance!
          </p>
        </motion.div>
      )}
    </div>
  );
}

