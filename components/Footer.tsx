'use client';

import Link from 'next/link';
import { Leaf, Sprout } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-earthy-green text-white/80 w-full rounded-t-[4rem]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 max-w-7xl mx-auto px-10 py-24">
        <div className="space-y-6">
          <div className="text-2xl font-headline font-bold text-white flex items-center gap-2">
            <Leaf className="text-sunny-yellow" size={28} />
            Gourmet&apos;Home
          </div>
          <p className="text-sm leading-relaxed">
            Cultiver le goût, célébrer la terre. Une expérience culinaire responsable au cœur de votre maison.
          </p>
          <div className="flex space-x-6">
            <Link href="#" className="text-white hover:text-sunny-yellow transition-colors">
              <Leaf size={24} />
            </Link>
            <Link href="#" className="text-white hover:text-sunny-yellow transition-colors">
              <Sprout size={24} />
            </Link>
          </div>
        </div>
        
        <div className="space-y-6">
          <h5 className="font-headline text-lg font-bold text-sunny-yellow">Découvrir</h5>
          <ul className="space-y-4">
            <li><Link href="#" className="hover:text-white transition-colors text-sm">Nos Producteurs</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors text-sm">Menus de Saison</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors text-sm">La Gazette</Link></li>
          </ul>
        </div>
        
        <div className="space-y-6">
          <h5 className="font-headline text-lg font-bold text-sunny-yellow">Engagement</h5>
          <ul className="space-y-4">
            <li><Link href="#" className="hover:text-white transition-colors text-sm">Charte Durable</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors text-sm">Circuit Court</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors text-sm">Contactez-nous</Link></li>
          </ul>
        </div>
        
        <div className="space-y-6">
          <h5 className="font-headline text-lg font-bold text-sunny-yellow">Localisation</h5>
          <p className="text-sm leading-relaxed">
            Siège Nature<br />
            Lyon & Paris, France<br />
            bonjour@gourmethome.com
          </p>
          <div className="pt-4">
            <button className="bg-white/10 px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest text-white hover:bg-white/20 transition-colors border border-white/20">
              S&apos;inscrire à la newsletter
            </button>
          </div>
        </div>
      </div>
      
      <div className="border-t border-white/10 py-8 text-center text-xs opacity-60">
        © 2024 Gourmet&apos;Home. Passionnément Local. Durable par Nature.
      </div>
    </footer>
  );
}
