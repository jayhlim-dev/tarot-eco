'use client';

import { cn } from '@/lib/utils';

export function CardPlaceholder({ name, className, size = 'default' }) {
  const sizes = {
    sm: 'w-24 h-40 text-xs',
    default: 'w-32 h-56 text-sm',
    md: 'w-40 h-64 text-base',
    lg: 'w-48 h-80 text-lg',
    xl: 'w-64 h-96 text-xl'
  };
  
  // Get first letter or initials
  const getInitials = (name) => {
    if (!name) return '?';
    const words = name.split(' ');
    if (words.length >= 2) {
      return (words[0][0] + words[words.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };
  
  const initials = getInitials(name);
  
  return (
    <div
      className={cn(
        'relative flex items-center justify-center rounded-xl',
        'bg-gradient-to-br from-purple-600 via-indigo-600 to-purple-800',
        'border-2 border-purple-400/50 shadow-lg',
        'overflow-hidden',
        sizes[size],
        className
      )}
    >
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:20px_20px]"></div>
      </div>
      
      {/* Card content */}
      <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center">
        <div className="text-white/90 font-bold mb-2 leading-tight">
          {initials}
        </div>
        <div className="text-white/70 text-xs font-medium leading-tight line-clamp-3">
          {name}
        </div>
      </div>
      
      {/* Corner decoration */}
      <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-white/30 rounded-tl-lg"></div>
      <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-white/30 rounded-br-lg"></div>
    </div>
  );
}

