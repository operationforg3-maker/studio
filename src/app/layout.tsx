'use client';

import { useState, useEffect } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Analytics } from '@vercel/analytics/react';
import { Header } from '@/components/layout/header';
import { OffCanvasMenu } from '@/components/layout/off-canvas-menu';
import { AnimatedShapes } from '@/components/layout/animated-shapes';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [fontSize, setFontSize] = useState(16); // Default font size in pixels

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
      setFontSize(Number(savedFontSize));
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
    localStorage.setItem('fontSize', String(fontSize));
  }, [fontSize]);

  const handleMenuOpen = () => {
    setIsMenuOpen(true);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };
  
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const increaseFontSize = () => {
    setFontSize(prevSize => Math.min(prevSize + 1, 24)); // Cap max font size
  };

  const decreaseFontSize = () => {
    setFontSize(prevSize => Math.max(prevSize - 1, 12)); // Cap min font size
  };

  return (
    <html lang="pl" className="">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <AnimatedShapes />
        <div className="relative min-h-screen">
          <div
            className={`relative min-h-screen transition-all duration-500 ease-in-out transform-gpu ${isMenuOpen ? 'scale-90 -translate-x-full rounded-2xl overflow-hidden md:-translate-x-[40%]' : 'scale-100 translate-x-0'}`}>
            <Header onMenuOpen={handleMenuOpen} isMenuOpen={isMenuOpen} />
            <div className="relative z-10">{children}</div>
             {isMenuOpen && (
              <div
                className="absolute inset-0 z-40"
                onClick={handleMenuClose}
              />
            )}
          </div>
        </div>
        <OffCanvasMenu 
          isOpen={isMenuOpen} 
          onClose={handleMenuClose} 
          toggleTheme={toggleTheme} 
          currentTheme={theme}
          increaseFontSize={increaseFontSize}
          decreaseFontSize={decreaseFontSize}
        />
       
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
