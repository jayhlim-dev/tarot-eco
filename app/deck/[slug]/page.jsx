'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getCardByName } from '@/lib/tarot-api';
import { getCategoryInterpretation } from '@/lib/prophet-categories';
import { TarotCard } from '@/components/tarot-card';
import { SuggestedCards } from '@/components/suggested-cards';
import { ShareCard } from '@/components/share-card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Sparkles, RotateCcw, Heart, Briefcase, HeartPulse } from 'lucide-react';

export default function CardDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upright');
  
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
      <div className="flex items-center justify-center min-h-[600px]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center space-y-4"
        >
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-500">Loading card...</p>
        </motion.div>
      </div>
    );
  }
  
  const loveInterpretation = getCategoryInterpretation(card, 'relationship');
  const careerInterpretation = getCategoryInterpretation(card, 'career');
  const healthInterpretation = getCategoryInterpretation(card, 'health');
  
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 dark:from-purple-950/20 dark:via-indigo-950/20 dark:to-pink-950/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(147,51,234,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.1),transparent_50%)]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link href="/deck">
            <Button 
              variant="ghost" 
              className="backdrop-blur-sm bg-white/50 dark:bg-gray-900/50 border border-white/20 hover:bg-white/70 dark:hover:bg-gray-900/70"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Deck
            </Button>
          </Link>
        </motion.div>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Card Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24 space-y-6">
              {/* Card Image with Glass Effect */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl"></div>
                <div className="relative backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-3xl p-8 border border-white/20 dark:border-gray-700/20 shadow-2xl">
                  <div className="flex justify-center">
                    <TarotCard card={card} size="xl" link={false} />
                  </div>
                </div>
              </div>
              
              {/* Card Info Glass Card */}
              <div className="backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 rounded-2xl p-6 border border-white/20 dark:border-gray-700/20 shadow-xl">
                <div className="text-center space-y-3">
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    {card.name}
                  </h1>
                  {card.suit && (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100/50 dark:bg-purple-900/30 border border-purple-200/50 dark:border-purple-700/50">
                      <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                        {card.suit}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Share Button */}
              <div className="backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 rounded-2xl p-4 border border-white/20 dark:border-gray-700/20 shadow-xl">
                <ShareCard card={card} type="reading" />
              </div>
            </div>
          </motion.div>
          
          {/* Right Column - Meanings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Tab Navigation */}
            <div className="backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 rounded-2xl p-2 border border-white/20 dark:border-gray-700/20 shadow-xl">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('upright')}
                  className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all ${
                    activeTab === 'upright'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-800/50'
                  }`}
                >
                  Upright
                </button>
                {card.meaning_rev && (
                  <button
                    onClick={() => setActiveTab('reversed')}
                    className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all ${
                      activeTab === 'reversed'
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-800/50'
                    }`}
                  >
                    <RotateCcw className="w-4 h-4 inline mr-2" />
                    Reversed
                  </button>
                )}
              </div>
            </div>
            
            {/* Meaning Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 rounded-2xl p-8 border border-white/20 dark:border-gray-700/20 shadow-xl"
            >
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-purple-600" />
                {activeTab === 'upright' ? 'Upright Meaning' : 'Reversed Meaning'}
              </h2>
              <div className="space-y-4">
                <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                  {activeTab === 'upright' ? card.meaning_up : card.meaning_rev}
                </p>
                {card.desc && (
                  <div className="pt-4 mt-4 border-t border-white/20 dark:border-gray-700/20">
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
            
            {/* Life Areas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="backdrop-blur-xl bg-gradient-to-br from-pink-500/10 to-rose-500/10 dark:from-pink-500/20 dark:to-rose-500/20 rounded-2xl p-6 border border-pink-200/30 dark:border-pink-700/30 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-pink-100/50 dark:bg-pink-900/30">
                    <Heart className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Love</h3>
                </div>
                <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {loveInterpretation.upright}
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="backdrop-blur-xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/20 rounded-2xl p-6 border border-blue-200/30 dark:border-blue-700/30 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-blue-100/50 dark:bg-blue-900/30">
                    <Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Career</h3>
                </div>
                <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {careerInterpretation.upright}
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="backdrop-blur-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 dark:from-green-500/20 dark:to-emerald-500/20 rounded-2xl p-6 border border-green-200/30 dark:border-green-700/30 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-green-100/50 dark:bg-green-900/30">
                    <HeartPulse className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Health</h3>
                </div>
                <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {healthInterpretation.upright}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
        
        {/* Suggested Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="pt-8"
        >
          <div className="backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 rounded-2xl p-6 border border-white/20 dark:border-gray-700/20 shadow-xl">
            <SuggestedCards currentCard={card} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

