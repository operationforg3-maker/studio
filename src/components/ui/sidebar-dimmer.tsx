'use client';

import { useSidebar } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

export function SidebarDimmer() {
  const { open, openMobile, setOpen, setOpenMobile } = useSidebar();
  const isOpen = open || openMobile;

  const handleClick = () => {
    if (open) setOpen(false);
    if (openMobile) setOpenMobile(false);
  };

  return (
    <div
      onClick={handleClick}
      className={cn(
        'sidebar-inset-overlay opacity-0 pointer-events-none',
        isOpen && 'opacity-100 pointer-events-auto'
      )}
    />
  );
}
