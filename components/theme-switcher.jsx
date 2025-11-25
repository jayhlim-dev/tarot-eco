'use client';

import { useEffect, useState } from 'react';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { getTheme, saveTheme } from '@/lib/cache-service';
import { Button } from './ui/button';

export function ThemeSwitcher() {
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    const savedTheme = getTheme();
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);
  
  const applyTheme = (newTheme) => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark', 'mystic');
    root.classList.add(newTheme);
    
    // Update meta theme-color
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      if (newTheme === 'light') {
        metaThemeColor.setAttribute('content', '#ffffff');
      } else if (newTheme === 'mystic') {
        metaThemeColor.setAttribute('content', '#1a0b2e');
      } else {
        metaThemeColor.setAttribute('content', '#0f172a');
      }
    }
  };
  
  const themes = [
    { id: 'light', name: 'Light', icon: Sun },
    { id: 'dark', name: 'Dark', icon: Moon },
    { id: 'mystic', name: 'Mystic', icon: Sparkles }
  ];
  
  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    saveTheme(newTheme);
    applyTheme(newTheme);
  };
  
  if (!mounted) {
    return (
      <div className="flex gap-2">
        {themes.map((t) => (
          <Button key={t.id} variant="outline" size="icon" disabled>
            <t.icon className="w-4 h-4" />
          </Button>
        ))}
      </div>
    );
  }
  
  return (
    <div className="flex gap-2">
      {themes.map((t) => {
        const Icon = t.icon;
        return (
          <Button
            key={t.id}
            variant={theme === t.id ? 'default' : 'outline'}
            size="icon"
            onClick={() => handleThemeChange(t.id)}
            title={t.name}
            aria-label={`Switch to ${t.name} theme`}
          >
            <Icon className="w-4 h-4" />
          </Button>
        );
      })}
    </div>
  );
}

