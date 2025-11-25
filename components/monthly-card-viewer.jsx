'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TarotCard } from './tarot-card';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { getMonthlyCard, saveMonthlyCard, canDrawMonthlyCard } from '@/lib/cache-service';
import { drawCard } from '@/lib/tarot-draw';
import { formatDate } from '@/lib/utils';
import { Moon, Calendar } from 'lucide-react';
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
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 border-indigo-200 dark:border-indigo-800">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Moon className="w-6 h-6 text-indigo-600" />
            <CardTitle className="text-2xl">Monthly Tarot Card</CardTitle>
          </div>
          <CardDescription>
            {card 
              ? `Your ritual card for ${currentMonth}`
              : 'Draw your monthly card for deeper monthly guidance'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="wait">
            {card ? (
              <motion.div
                key="card"
                initial={{ opacity: 0, scale: 0.8, rotateY: -180 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 180 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center gap-6"
              >
                <div className="flex justify-center">
                  <TarotCard card={card} size="lg" link={false} />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold">{card.name}</h3>
                  {card.meaning_up && (
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
                      {card.meaning_up}
                    </p>
                  )}
                  <div className="flex gap-4 justify-center pt-4">
                    <Link href={`/deck/${card.name?.toLowerCase().replace(/\s+/g, '-')}`}>
                      <Button variant="outline">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12 space-y-4"
              >
                <Calendar className="w-16 h-16 text-indigo-400" />
                <p className="text-gray-600 dark:text-gray-400">
                  Begin your monthly ritual reading
                </p>
                <Button
                  onClick={handleDraw}
                  disabled={loading || !canDraw}
                  size="lg"
                  className="mt-4"
                >
                  {loading ? 'Drawing...' : 'Draw Your Monthly Card'}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
      
      {card && (
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              This card will guide you through {currentMonth}. A new card will be available next month.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

