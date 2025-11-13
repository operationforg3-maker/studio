import type { Metadata } from 'next';
import ClientLayout from './client-layout';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aleksandra Gierczyk - Psycholog, Psychoterapeuta, Specjalista Psychoterapii Uzależnień',
  description: 'Prywatna praktyka w centrum Poznania oraz online. Terapia psychodynamiczna, terapia oparta na mentalizacji (MBT). Terapia krótko i długoterminowa.',
  keywords: 'psycholog, psychoterapeuta, psychoterapia, uzależnienia, poznań, online, mbt, psychodynamiczna, aleksandra gierczyk',
  authors: [{ name: 'Aleksandra Gierczyk' }],
  creator: 'Aleksandra Gierczyk',
  publisher: 'Aleksandra Gierczyk',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
