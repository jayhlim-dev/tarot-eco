'use client';

import { cn } from '@/lib/utils';

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        'flex h-10 w-full rounded-lg border border-gray-300 dark:border-gray-700',
        'bg-white dark:bg-gray-900 px-3 py-2 text-sm',
        'ring-offset-white dark:ring-offset-gray-950',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'placeholder:text-gray-400 dark:placeholder:text-gray-600',
        className
      )}
      {...props}
    />
  );
}

