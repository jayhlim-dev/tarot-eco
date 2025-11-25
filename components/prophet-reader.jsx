'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROPHET_CATEGORIES, getCategoryInterpretation } from '@/lib/prophet-categories';
import { drawCards } from '@/lib/tarot-draw';
import { addToHistory } from '@/lib/cache-service';
import { TarotCard } from './tarot-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Sparkles, ArrowLeft, RefreshCw } from 'lucide-react';
import { ShareCard } from './share-card';

export function ProphetReader() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [reversed, setReversed] = useState([]);
  
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCards([]);
    setReversed([]);
  };
  
  const handleDrawReading = async () => {
    if (!selectedCategory) return;
    
    setLoading(true);
    try {
      // Draw 3 cards for the reading
      const drawnCards = await drawCards(3);
      
      // Randomly determine which cards are reversed (30% chance each)
      const reversedCards = drawnCards.map(() => Math.random() < 0.3);
      
      setCards(drawnCards);
      setReversed(reversedCards);
      
      // Save to history
      drawnCards.forEach((card, index) => {
        addToHistory(card, `prophet-${selectedCategory.id}`, `Category: ${selectedCategory.name}`);
      });
    } catch (error) {
      console.error('Error drawing cards:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleReset = () => {
    setSelectedCategory(null);
    setCards([]);
    setReversed([]);
  };
  
  if (cards.length > 0) {
    const category = selectedCategory;
    const interpretations = cards.map((card, index) => 
      getCategoryInterpretation(card, category.id)
    );
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="text-3xl">{category.icon}</span>
              {category.name} Reading
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {category.description}
            </p>
          </div>
          <Button variant="outline" onClick={handleReset}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            New Reading
          </Button>
        </div>
        
        {/* Cards Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="space-y-4"
            >
              <div className="text-center">
                <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                  {index === 0 ? 'Past / Situation' : index === 1 ? 'Present / Action' : 'Future / Outcome'}
                </h3>
                <div className="flex justify-center">
                  <TarotCard 
                    card={card} 
                    reversed={reversed[index]} 
                    size="md" 
                    link={false}
                  />
                </div>
                <h4 className="text-lg font-bold mt-4">{card.name}</h4>
                {reversed[index] && (
                  <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold rounded bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300">
                    REVERSED
                  </span>
                )}
              </div>
              
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {reversed[index] 
                      ? interpretations[index].reversed 
                      : interpretations[index].upright
                    }
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {/* Overall Reading Summary */}
        <Card className={`bg-gradient-to-br ${category.color} border-0`}>
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Your {category.name} Reading Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-white/90 leading-relaxed">
              Your {category.name.toLowerCase()} reading reveals a journey from {cards[0]?.name} 
              {reversed[0] ? ' (reversed)' : ''} representing your past situation, through {cards[1]?.name}
              {reversed[1] ? ' (reversed)' : ''} showing your present actions, leading to {cards[2]?.name}
              {reversed[2] ? ' (reversed)' : ''} as your potential future outcome. 
              Reflect on these cards and their meanings to guide your path forward.
            </p>
          </CardContent>
        </Card>
        
        {/* Share Reading */}
        <div className="flex justify-center">
          <ShareCard 
            card={cards[1] || cards[0]} 
            type={`${category.name} Reading`} 
          />
        </div>
      </div>
    );
  }
  
  if (selectedCategory) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={handleReset}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="text-3xl">{selectedCategory.icon}</span>
              {selectedCategory.name} Reading
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {selectedCategory.description}
            </p>
          </div>
        </div>
        
        <Card className={`bg-gradient-to-br ${selectedCategory.color} border-0`}>
          <CardContent className="p-8 text-center">
            <div className="space-y-4">
              <p className="text-white text-lg font-medium">
                Focus on your question about {selectedCategory.name.toLowerCase()}...
              </p>
              <div className="space-y-2">
                {selectedCategory.questions.map((question, index) => (
                  <p key={index} className="text-white/80 text-sm">
                    "{question}"
                  </p>
                ))}
              </div>
              <Button
                onClick={handleDrawReading}
                disabled={loading}
                size="lg"
                className="mt-6 bg-white text-gray-900 hover:bg-gray-100"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                    Drawing Cards...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Draw Your Reading
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold flex items-center justify-center gap-3">
          <Sparkles className="w-10 h-10 text-purple-600" />
          The Prophet
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Choose a category for your personalized tarot reading. The cards will reveal insights 
          specific to your chosen area of life.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {PROPHET_CATEGORIES.map((category) => (
          <motion.div
            key={category.id}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Card 
              className={`cursor-pointer hover:shadow-xl transition-all bg-gradient-to-br ${category.color} border-0`}
              onClick={() => handleCategorySelect(category)}
            >
              <CardContent className="p-6 text-center space-y-3">
                <div className="text-5xl">{category.icon}</div>
                <h3 className="text-xl font-bold text-white">{category.name}</h3>
                <p className="text-sm text-white/90">{category.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

