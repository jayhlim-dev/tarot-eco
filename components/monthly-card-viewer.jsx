'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TarotCard } from './tarot-card';
import { Button } from './ui/button';
import { getMonthlyCard, saveMonthlyCard, canDrawMonthlyCard } from '@/lib/cache-service';
import { drawCard } from '@/lib/tarot-draw';
import { getMonthlyGuidance } from '@/lib/daily-guidance';
import { formatDate } from '@/lib/utils';
import { Moon, Calendar, Sparkles, Target, TrendingUp, ArrowRight, RefreshCw } from 'lucide-react';
import Link from 'next/link';

export function MonthlyCardViewer() {
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [canDraw, setCanDraw] = useState(false);
  
  useEffect(() => {
    const cached = getMonthlyCard();
    if (cached) {
      setCard(cached);
    } else {
      setCanDraw(true);
    }
  }, []);
  
  const handleDraw = async () => {
    if (!canDrawMonthlyCard()) return;
    
    setLoading(true);
    try {
      const drawnCard = await drawCard();
      if (drawnCard) {
        setCard(drawnCard);
        saveMonthlyCard(drawnCard);
        setCanDraw(false);
      }
    } catch (error) {
      console.error('Error drawing card:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  
  return (
    <div className="space-y-6 max-w-5xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        {/* Glow Effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-xl opacity-30"></div>
        
        {/* Glass Card */}
        <div className="relative backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-3xl p-8 border border-white/20 dark:border-gray-700/20 shadow-2xl">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-lg opacity-50"></div>
                <div className="relative p-3 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-400/30">
                  <Moon className="w-6 h-6 text-indigo-300" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-white">Monthly Tarot Card</h2>
            </div>
            <p className="text-purple-200/80">
              {card 
                ? `Your ritual card for ${currentMonth}`
                : 'Draw your monthly card for deeper monthly guidance'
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
                
                {/* Monthly Guidance */}
                {(() => {
                  const guidance = getMonthlyGuidance(card);
                  return (
                    <div className="space-y-6">
                      {/* Main Message */}
                      <div className="backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-2xl p-6 border border-white/20 dark:border-gray-700/20 shadow-xl">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500">
                            <Moon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-2 text-white">
                              Your Month Ahead
                            </h3>
                            <p className="text-lg leading-relaxed text-purple-100/90">
                              {guidance.message}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Monthly Themes */}
                      <div className="backdrop-blur-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl p-6 border border-indigo-400/30 shadow-xl">
                        <h4 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
                          <Sparkles className="w-5 h-5 text-indigo-300" />
                          Monthly Themes
                        </h4>
                        <ul className="space-y-3">
                          {guidance.monthlyThemes.map((theme, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-start gap-3 text-purple-100/90"
                            >
                              <ArrowRight className="w-5 h-5 text-indigo-300 flex-shrink-0 mt-0.5" />
                              <span>{theme}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* What to Focus On */}
                      <div className="backdrop-blur-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 border border-blue-400/30 shadow-xl">
                        <h4 className="text-lg font-bold mb-3 flex items-center gap-2 text-white">
                          <Target className="w-5 h-5 text-blue-300" />
                          What to Focus On
                        </h4>
                        <p className="text-purple-100/90 leading-relaxed">
                          {guidance.whatToFocusOn}
                        </p>
                      </div>
                      
                      {/* Monthly Outlook */}
                      <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-400/30 shadow-xl">
                        <h4 className="text-lg font-bold mb-3 flex items-center gap-2 text-white">
                          <TrendingUp className="w-5 h-5 text-purple-300" />
                          Monthly Outlook
                        </h4>
                        <p className="text-purple-100/90 leading-relaxed">
                          {guidance.monthlyOutlook}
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
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-xl opacity-30"></div>
                  <div className="relative w-20 h-20 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-400/30">
                    <Calendar className="w-10 h-10 text-indigo-300" />
                  </div>
                </div>
                <p className="text-purple-200/90 text-lg">
                  Begin your monthly ritual reading
                </p>
                <Button
                  onClick={handleDraw}
                  disabled={loading || !canDraw}
                  size="lg"
                  className="mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0 shadow-lg hover:shadow-indigo-500/50 text-lg px-8 py-6"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                      Drawing...
                    </>
                  ) : (
                    <>
                      <Moon className="w-5 h-5 mr-2" />
                      Draw Your Monthly Card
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
            This card will guide you through {currentMonth}. A new card will be available next month.
          </p>
        </motion.div>
      )}
    </div>
  );
}

