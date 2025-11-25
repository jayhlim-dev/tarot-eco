'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getCardByName } from '@/lib/tarot-api';
import { TarotCard } from '@/components/tarot-card';
import { SuggestedCards } from '@/components/suggested-cards';
import { ShareCard } from '@/components/share-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function CardDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const loadCard = async () => {
      setLoading(true);
      const cardData = await getCardByName(params.slug);
      if (!cardData) {
        router.push('/deck');
        return;
      }
      setCard(cardData);
      setLoading(false);
    };
    
    if (params.slug) {
      loadCard();
    }
  }, [params.slug, router]);
  
  if (loading || !card) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-gray-500">Loading card...</p>
      </div>
    );
  }
  
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Back button */}
      <Link href="/deck">
        <Button variant="ghost" className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Deck
        </Button>
      </Link>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* Card Image */}
        <div className="flex flex-col items-center space-y-6">
          <div className="w-full max-w-md">
            <TarotCard card={card} size="xl" link={false} />
          </div>
          <ShareCard card={card} type="reading" />
        </div>
        
        {/* Card Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{card.name}</h1>
            {card.suit && (
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {card.suit}
              </p>
            )}
          </div>
          
          {/* Upright Meaning */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Upright Meaning</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {card.meaning_up && (
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {card.meaning_up}
                </p>
              )}
              {card.desc && (
                <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Reversed Meaning */}
          {card.meaning_rev && (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Reversed Meaning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {card.meaning_rev}
                </p>
              </CardContent>
            </Card>
          )}
          
          {/* Love, Career, Health */}
          {(card.meaning_up || card.meaning_rev) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Love</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {card.meaning_up || 'Explore the card\'s meaning for insights into love and relationships.'}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Career</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {card.meaning_up || 'Discover what this card reveals about your professional path.'}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {card.meaning_up || 'Learn what this card suggests about your well-being.'}
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </motion.div>
      
      {/* Suggested Cards */}
      <div className="pt-8 border-t border-gray-200 dark:border-gray-800">
        <SuggestedCards currentCard={card} />
      </div>
    </div>
  );
}

