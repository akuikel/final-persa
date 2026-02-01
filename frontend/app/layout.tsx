import type React from 'react';
import type { Metadata } from 'next';
import './globals.css';


export const metadata: Metadata = {
  title: 'Voice Agent - AI Voice Assistant',
  description: 'AI-powered voice assistant that makes and receives calls on your behalf',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/logo.png', sizes: '32x32', type: 'image/png' },
      { url: '/logo.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="font-sans" suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
