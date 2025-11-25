'use client';

import { useEffect, useState } from 'react';
import { getTheme } from '@/lib/cache-service';

export function ThemeProvider({ children }) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    const theme = getTheme();
    const root = document.documentElement;
    root.classList.remove('light', 'dark', 'mystic');
    root.classList.add(theme);
    
    // Update meta theme-color
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      if (theme === 'light') {
        metaThemeColor.setAttribute('content', '#ffffff');
      } else if (theme === 'mystic') {
        metaThemeColor.setAttribute('content', '#1a0b2e');
      } else {
        metaThemeColor.setAttribute('content', '#0f172a');
      }
    }
  }, []);
  
  if (!mounted) {
    return <>{children}</>;
  }
  
  return <>{children}</>;
}

