'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { DailyCardViewer } from '@/components/daily-card-viewer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { isOnboardingComplete } from '@/lib/cache-service';
import { Sparkles, Moon, BookOpen, History, ArrowRight, Wand2 } from 'lucide-react';

export default function HomePage() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const router = useRouter();
  
  useEffect(() => {
    if (!isOnboardingComplete()) {
      router.push('/onboarding');
    }
  }, [router]);
  
  const features = [
    {
      icon: Sparkles,
      title: 'Daily Card',
      description: 'Get your daily guidance',
      href: '/daily',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: Moon,
      title: 'Monthly Card',
      description: 'Deep monthly insights',
      href: '/monthly',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Wand2,
      title: 'The Prophet',
      description: 'Category-based readings',
      href: '/prophet',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: BookOpen,
      title: 'Full Deck',
      description: 'Explore all 78 cards',
      href: '/deck',
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: History,
      title: 'History',
      description: 'Your reading journal',
      href: '/history',
      color: 'from-purple-500 to-pink-500'
    }
  ];
  
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
          Welcome to Tarot Eco
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Discover guidance, insight, and wisdom through the ancient art of tarot reading.
          Your journey of self-discovery begins here.
        </p>
      </motion.div>
      
      {/* Daily Card Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <DailyCardViewer />
      </motion.div>
      
      {/* Feature Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
      >
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Link key={feature.href} href={feature.href}>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow cursor-pointer">
                  <CardContent className="p-6 space-y-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center text-white`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {feature.description}
                      </p>
                    </div>
                    <div className="flex items-center text-purple-600 dark:text-purple-400 font-medium text-sm">
                      Explore <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </Link>
          );
        })}
      </motion.div>
    </div>
  );
}
