'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { completeOnboarding } from '@/lib/cache-service';
import { Sparkles, Moon, BookOpen, ArrowRight, ArrowLeft } from 'lucide-react';

const steps = [
  {
    icon: Sparkles,
    title: 'Welcome to Your Tarot Journey',
    description: 'Discover daily guidance and insights through the ancient wisdom of tarot cards. Each card holds a message waiting for you.',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    icon: Moon,
    title: 'Daily Energy Guidance',
    description: 'Draw a daily card each morning for guidance throughout your day. Your monthly card offers deeper insights for the month ahead.',
    color: 'from-indigo-500 to-blue-500'
  },
  {
    icon: BookOpen,
    title: 'Explore the Full Deck',
    description: 'Browse all 78 tarot cards, learn their meanings, and keep a journal of your readings. Your journey of self-discovery begins now.',
    color: 'from-blue-500 to-purple-500'
  }
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();
  
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };
  
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const handleComplete = () => {
    completeOnboarding();
    router.push('/');
  };
  
  const current = steps[currentStep];
  const Icon = current.icon;
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900">
      <Card className="w-full max-w-2xl">
        <CardContent className="p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="flex justify-center">
                <div className={`p-6 rounded-full bg-gradient-to-br ${current.color} text-white`}>
                  <Icon className="w-16 h-16" />
                </div>
              </div>
              
              <div className="text-center space-y-4">
                <h1 className="text-3xl md:text-4xl font-bold">
                  {current.title}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  {current.description}
                </p>
              </div>
              
              {/* Progress dots */}
              <div className="flex justify-center gap-2">
                {steps.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 rounded-full transition-all ${
                      index === currentStep
                        ? 'w-8 bg-purple-600'
                        : 'w-2 bg-gray-300 dark:bg-gray-700'
                    }`}
                  />
                ))}
              </div>
              
              {/* Navigation */}
              <div className="flex justify-between items-center pt-4">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                
                <Button onClick={handleNext} size="lg">
                  {currentStep === steps.length - 1 ? (
                    <>
                      Get Started
                      <Sparkles className="w-4 h-4 ml-2" />
                    </>
                  ) : (
                    <>
                      Next
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  );
}

