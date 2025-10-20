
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
      <div className="relative flex h-24 w-24">
        <div className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/75 opacity-75"></div>
        <div className="relative inline-flex h-24 w-24 rounded-full bg-primary/90"></div>
      </div>
    </div>
  );
}
