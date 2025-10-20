
'use client';

import { cn } from '@/lib/utils';

interface LoaderProps {
  isLoading: boolean;
}

export function Loader({ isLoading }: LoaderProps) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-[200] flex items-center justify-center bg-background transition-opacity duration-500',
        isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      <div className="relative h-24 w-24">
        <div className="absolute inset-0 animate-pulse-colors rounded-full [animation-delay:-0.3s]"></div>
        <div className="absolute inset-0 animate-pulse-colors rounded-full [animation-delay:-0.2s]"></div>
        <div className="absolute inset-0 animate-pulse-colors rounded-full [animation-delay:-0.1s]"></div>
        <div className="absolute inset-0 animate-pulse-colors rounded-full"></div>
      </div>
    </div>
  );
}
