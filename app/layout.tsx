import type {Metadata} from 'next';
import {Outfit, Manrope} from 'next/font/google';
import './globals.css'; // Global styles

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Gourmet'Home - Votre Table, Une Histoire de Goût",
  description: 'Découvrez une cuisine engagée où chaque ingrédient provient directement de nos producteurs locaux.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr" className={`${outfit.variable} ${manrope.variable}`}>
      <body className="antialiased selection:bg-sunny-yellow/30" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
