'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Sparkles, Home, Calendar, Moon, BookOpen, History, Wand2 } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/daily', label: 'Daily', icon: Calendar },
  { href: '/monthly', label: 'Monthly', icon: Moon },
  { href: '/prophet', label: 'Prophet', icon: Wand2 },
  { href: '/deck', label: 'Deck', icon: BookOpen },
  { href: '/history', label: 'History', icon: History }
];

export function Navigation() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    const checkTheme = () => {
      if (typeof window !== 'undefined') {
        const root = document.documentElement;
        setIsDark(root.classList.contains('dark') || root.classList.contains('mystic'));
      }
    };
    checkTheme();
    
    // Watch for theme changes
    const observer = new MutationObserver(checkTheme);
    if (typeof window !== 'undefined') {
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class']
      });
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <nav 
      className="border-b backdrop-blur-sm sticky top-0 z-50 theme-border"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-primary) 80%, transparent)',
        borderColor: 'var(--border-color)'
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Tarot Eco
            </span>
          </Link>
          
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'text-purple-700'
                      : 'theme-text-secondary hover:opacity-80'
                  )}
                  style={{
                    color: isActive ? undefined : 'var(--text-secondary)',
                    backgroundColor: isActive 
                      ? (mounted && isDark
                          ? 'rgba(147, 51, 234, 0.2)' 
                          : 'rgba(147, 51, 234, 0.1)')
                      : 'transparent'
                  }}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

