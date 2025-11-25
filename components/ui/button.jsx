'use client';

import { cn } from '@/lib/utils';

export function Button({ 
  children, 
  className, 
  variant = 'default',
  size = 'default',
  ...props 
}) {
  const variants = {
    default: 'bg-purple-600 hover:bg-purple-700 text-white',
    outline: 'border-2 border-purple-600 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950',
    ghost: 'hover:bg-purple-100 dark:hover:bg-purple-900 text-purple-600',
    destructive: 'bg-red-600 hover:bg-red-700 text-white'
  };
  
  const sizes = {
    default: 'px-4 py-2 text-sm',
    sm: 'px-3 py-1.5 text-xs',
    lg: 'px-6 py-3 text-base',
    icon: 'p-2'
  };
  
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500',
        'disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

