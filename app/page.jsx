'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { DailyCardViewer } from '@/components/daily-card-viewer';
import { isOnboardingComplete } from '@/lib/cache-service';
import { Sparkles, Moon, BookOpen, History, ArrowRight, Wand2, Eye } from 'lucide-react';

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
      
      <div className="relative space-y-12 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6"
        >
          <div className="flex items-center justify-center mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full blur-xl opacity-50"></div>
              <div className="relative backdrop-blur-xl bg-white/10 rounded-full p-4 border border-purple-400/30">
                <Eye className="w-12 h-12 text-purple-300" />
              </div>
            </motion.div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent">
            WELCOME TO TAROT ECO
          </h1>
          <div className="flex items-center justify-center gap-2 text-purple-300/80">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-400"></div>
            <Sparkles className="w-5 h-5" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-400"></div>
          </div>
          <p className="text-lg text-purple-200/80 max-w-2xl mx-auto">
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto px-4"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link key={feature.href} href={feature.href}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group h-full"
                >
                  {/* Glow Effect */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                  
                  {/* Glass Card */}
                  <div className="relative backdrop-blur-xl bg-white/10 dark:bg-gray-900/10 rounded-2xl p-6 border border-white/20 dark:border-gray-700/20 shadow-xl h-full hover:shadow-2xl transition-all">
                    {/* Animated Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-10 rounded-2xl`}></div>
                    
                    <div className="relative space-y-4">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white shadow-lg`}>
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                        <p className="text-purple-200/80 text-sm">
                          {feature.description}
                        </p>
                      </div>
                      <div className="flex items-center text-purple-300 font-medium text-sm group-hover:text-purple-200 transition-colors">
                        Explore <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                      
                      {/* Corner Accents */}
                      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-purple-400/50 rounded-tl-lg"></div>
                      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-purple-400/50 rounded-br-lg"></div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
