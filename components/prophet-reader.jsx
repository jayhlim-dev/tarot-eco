'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROPHET_CATEGORIES, getCategoryInterpretation } from '@/lib/prophet-categories';
import { drawCards } from '@/lib/tarot-draw';
import { addToHistory } from '@/lib/cache-service';
import { TarotCard } from './tarot-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Sparkles, ArrowLeft, RefreshCw, Wand2, Zap, Eye, Gem } from 'lucide-react';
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
    
    const positions = [
      { label: 'Past / Situation', icon: '⏮️' },
      { label: 'Present / Action', icon: '⏸️' },
      { label: 'Future / Outcome', icon: '⏭️' }
    ];
    
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Background */}
        <div className="fixed inset-0 -z-10">
          <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-20`}></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.3),transparent_70%)]"></div>
        </div>
        
        <div className="relative space-y-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between px-4 max-w-7xl mx-auto"
          >
            <div>
              <h2 className="text-3xl font-bold flex items-center gap-3 text-white">
                <span className="text-4xl">{category.icon}</span>
                {category.name} Reading
              </h2>
              <p className="text-purple-200/80 mt-1">
                {category.description}
              </p>
            </div>
            <Button 
              variant="ghost" 
              onClick={handleReset}
              className="backdrop-blur-xl bg-white/10 border border-white/20 hover:bg-white/20 text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              New Reading
            </Button>
          </motion.div>
          
          {/* Cards Display */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.2, type: "spring" }}
                className="space-y-4"
              >
                {/* Position Label */}
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 backdrop-blur-xl bg-white/10 rounded-full px-4 py-2 border border-white/20">
                    <span className="text-xl">{positions[index].icon}</span>
                    <h3 className="text-sm font-semibold text-purple-200">
                      {positions[index].label}
                    </h3>
                  </div>
                </div>
                
                {/* Card with Glow */}
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl blur opacity-30"></div>
                  <div className="relative backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20">
                    <div className="flex justify-center mb-4">
                      <TarotCard 
                        card={card} 
                        reversed={reversed[index]} 
                        size="md" 
                        link={false}
                      />
                    </div>
                    <h4 className="text-xl font-bold text-center text-white mb-2">{card.name}</h4>
                    {reversed[index] && (
                      <div className="flex justify-center mb-4">
                        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-red-500/20 text-red-300 border border-red-400/30">
                          REVERSED
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Interpretation */}
                <div className="backdrop-blur-xl bg-white/5 rounded-2xl p-5 border border-white/10">
                  <p className="text-sm text-purple-100/90 leading-relaxed">
                    {reversed[index] 
                      ? interpretations[index].reversed 
                      : interpretations[index].upright
                    }
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Reading Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="max-w-5xl mx-auto px-4"
          >
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500 rounded-3xl blur-xl opacity-50"></div>
              <div className="relative backdrop-blur-2xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <Gem className="w-6 h-6 text-purple-300" />
                  <h3 className="text-2xl font-bold text-white">
                    Reading Summary
                  </h3>
                </div>
                <p className="text-purple-100/90 leading-relaxed text-lg">
                  Your {category.name.toLowerCase()} reading reveals a journey from <span className="font-semibold text-purple-300">{cards[0]?.name}</span>
                  {reversed[0] ? ' (reversed)' : ''} representing your past situation, through <span className="font-semibold text-purple-300">{cards[1]?.name}</span>
                  {reversed[1] ? ' (reversed)' : ''} showing your present actions, leading to <span className="font-semibold text-purple-300">{cards[2]?.name}</span>
                  {reversed[2] ? ' (reversed)' : ''} as your potential future outcome. 
                  Reflect on these cards and their meanings to guide your path forward.
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Share Reading */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex justify-center px-4"
          >
            <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20">
              <ShareCard 
                card={cards[1] || cards[0]} 
                type={`${category.name} Reading`} 
              />
            </div>
          </motion.div>
        </div>
      </div>
    );
  }
  
  if (selectedCategory) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Background */}
        <div className="fixed inset-0 -z-10">
          <div className={`absolute inset-0 bg-gradient-to-br ${selectedCategory.color} opacity-20`}></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.3),transparent_70%)]"></div>
        </div>
        
        <div className="relative space-y-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 px-4"
          >
            <Button 
              variant="ghost" 
              onClick={handleReset}
              className="backdrop-blur-xl bg-white/10 border border-white/20 hover:bg-white/20 text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex-1">
              <h2 className="text-3xl font-bold flex items-center gap-3 text-white">
                <span className="text-4xl">{selectedCategory.icon}</span>
                {selectedCategory.name} Reading
              </h2>
              <p className="text-purple-200/80 mt-1">
                {selectedCategory.description}
              </p>
            </div>
          </motion.div>
          
          {/* Main Content */}
          <div className="max-w-4xl mx-auto px-4 space-y-6">
            {/* Question Focus Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-3xl blur-xl opacity-50"></div>
              <div className="relative backdrop-blur-2xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="text-center space-y-6">
                  <div className="flex justify-center">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border-2 border-purple-400/30 flex items-center justify-center"
                    >
                      <Eye className="w-10 h-10 text-purple-300" />
                    </motion.div>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Focus Your Intention
                    </h3>
                    <p className="text-purple-200/90 text-lg mb-6">
                      Contemplate your question about {selectedCategory.name.toLowerCase()}...
                    </p>
                  </div>
                  
                  {/* Questions */}
                  <div className="space-y-3">
                    {selectedCategory.questions.map((question, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.2 }}
                        className="backdrop-blur-xl bg-white/5 rounded-xl p-4 border border-white/10"
                      >
                        <p className="text-purple-100/90 italic">
                          "{question}"
                        </p>
                      </motion.div>
                    ))}
                  </div>
                  
                  {/* Draw Button */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="pt-6"
                  >
                    <Button
                      onClick={handleDrawReading}
                      disabled={loading}
                      size="lg"
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-0 shadow-lg hover:shadow-purple-500/50 text-lg px-8 py-6"
                    >
                      {loading ? (
                        <>
                          <RefreshCw className="w-6 h-6 mr-2 animate-spin" />
                          Drawing Cards...
                        </>
                      ) : (
                        <>
                          <Zap className="w-6 h-6 mr-2" />
                          Draw Your Reading
                        </>
                      )}
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Futuristic Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(139,92,246,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(99,102,241,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.2),transparent_70%)]"></div>
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        </div>
        
        {/* Floating Orbs */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      <div className="relative space-y-8 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full blur-xl opacity-50"></div>
              <div className="relative backdrop-blur-xl bg-white/10 rounded-full p-4 border border-purple-400/30">
                <Wand2 className="w-12 h-12 text-purple-300" />
              </div>
            </motion.div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent">
            THE PROPHET
          </h1>
          <div className="flex items-center justify-center gap-2 text-purple-300/80">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-400"></div>
            <Eye className="w-5 h-5" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-400"></div>
          </div>
          <p className="text-lg text-purple-200/80 max-w-2xl mx-auto">
            Select your path. The cards will reveal what lies ahead in your chosen domain.
          </p>
        </motion.div>
        
        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4">
          {PROPHET_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.95 }}
            >
              <div
                className="relative group cursor-pointer"
                onClick={() => handleCategorySelect(category)}
              >
                {/* Glow Effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${category.color} rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                
                {/* Glass Card */}
                <div className="relative backdrop-blur-xl bg-white/5 dark:bg-gray-900/5 rounded-2xl p-6 border border-white/10 dark:border-gray-700/10 shadow-2xl hover:shadow-purple-500/20 transition-all">
                  {/* Animated Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-10 rounded-2xl`}></div>
                  
                  <div className="relative text-center space-y-4">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      className="text-6xl mb-2"
                    >
                      {category.icon}
                    </motion.div>
                    
                    {/* Category Name */}
                    <h3 className="text-xl font-bold text-white drop-shadow-lg">
                      {category.name}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-sm text-purple-200/70 leading-relaxed">
                      {category.description}
                    </p>
                    
                    {/* Hover Indicator */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      className="h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent mx-auto"
                    />
                  </div>
                  
                  {/* Corner Accents */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-purple-400/50 rounded-tl-lg"></div>
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-purple-400/50 rounded-br-lg"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

