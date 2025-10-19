'use client';

import { useState, useEffect } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Analytics as VercelAnalytics } from '@vercel/analytics/react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { OffCanvasMenu } from '@/components/layout/off-canvas-menu';
import { AnimatedShapes } from '@/components/layout/animated-shapes';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { initializeFirebase } from '@/firebase';
import { getAnalytics, isSupported } from "firebase/analytics";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [fontSize, setFontSize] = useState(16); // Default font size in pixels

  useEffect(() => {
    initializeFirebase();
    isSupported().then(supported => {
      if (supported) {
        getAnalytics();
      }
    })
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
      setFontSize(Number(savedFontSize));
    }
  }, []);

  useEffect(() => {
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(theme);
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

  const resetFontSize = () => {
    setFontSize(16); // Reset to default font size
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

        <div className="fixed top-0 right-0 z-50 p-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={isMenuOpen ? handleMenuClose : handleMenuOpen}
              className="h-16 w-16 text-foreground hover:text-primary"
            >
              <Menu
                className={cn(
                  'h-12 w-12 transition-all duration-300 transform',
                  isMenuOpen ? 'scale-0 opacity-0 rotate-90' : 'scale-100 opacity-100 rotate-0'
                )}
              />
              <X
                className={cn(
                  'absolute h-12 w-12 transition-all duration-300 transform',
                  isMenuOpen ? 'scale-100 opacity-100 rotate-0' : 'scale-0 opacity-0 -rotate-90'
                )}
              />
              <span className="sr-only">{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
            </Button>
        </div>


        <div className="relative min-h-screen">
          <div
            className={`relative min-h-screen transition-all duration-500 ease-in-out transform-gpu ${isMenuOpen ? 'scale-90 -translate-x-full rounded-2xl overflow-hidden md:-translate-x-[40%]' : 'scale-100 translate-x-0'}`}>
            <Header onMenuOpen={handleMenuOpen} isMenuOpen={isMenuOpen} />
            <div className="relative z-10">{children}</div>
            {!isMenuOpen && <Footer />}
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
          resetFontSize={resetFontSize}
        />
       
        <Toaster />
        <VercelAnalytics />
      </body>
    </html>
  );
}
