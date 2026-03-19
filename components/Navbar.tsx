'use client';

import Link from 'next/link';
import { Leaf } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-moss/10">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
        <div className="text-2xl font-headline font-bold text-earthy-green flex items-center gap-2">
          <Leaf className="text-sunny-yellow" size={28} />
          Gourmet&apos;Home
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <Link href="#" className="text-earthy-green font-bold border-b-2 border-sunny-yellow">
            Accueil
          </Link>
          <Link href="#" className="text-on-surface-variant font-medium hover:text-warm-terracotta transition-colors">
            Nos Producteurs
          </Link>
          <Link href="#" className="text-on-surface-variant font-medium hover:text-warm-terracotta transition-colors">
            Expériences
          </Link>
          <Link href="#" className="text-on-surface-variant font-medium hover:text-warm-terracotta transition-colors">
            L&apos;Histoire
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <button className="hidden lg:block text-warm-terracotta font-bold hover:opacity-80 transition-opacity">
            Devenir Chef
          </button>
          <button className="bg-warm-terracotta text-white px-6 py-2.5 rounded-full font-bold hover:bg-clay transition-colors organic-shadow">
            Réserver une table
          </button>
        </div>
      </div>
    </nav>
  );
}
