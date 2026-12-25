import type { Metadata } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { themeScript } from '@starter/ui/theme';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = { title: 'Starter' };

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                {/* Set the theme before the page paints, so dark mode doesn't flash. */}
                <Script id="theme" strategy="beforeInteractive">
                    {themeScript}
                </Script>
            </head>
            <body className="font-sans antialiased">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
