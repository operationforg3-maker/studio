'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Analytics } from '@vercel/analytics/react';
import { Header } from '@/components/layout/header';
import { OffCanvasMenu } from '@/components/layout/off-canvas-menu';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuOpen = () => {
    setIsMenuOpen(true);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  return (
    <html lang="pl" className="">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <div
          className={`transition-transform duration-300 ease-in-out ${isMenuOpen ? '-translate-x-full md:-translate-x-2/5' : 'translate-x-0'}`}>
          <Header onMenuOpen={handleMenuOpen} />
          <main>{children}</main>
        </div>
        <OffCanvasMenu isOpen={isMenuOpen} onClose={handleMenuClose} />
        {isMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={handleMenuClose}
          />
        )}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
