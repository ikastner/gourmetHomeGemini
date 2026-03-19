'use client';

import { Truck, Sprout, HeartHandshake, Calendar } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-item', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-white/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="flex flex-col items-center text-center feature-item">
            <div className="w-16 h-16 bg-sunny-yellow/20 rounded-2xl flex items-center justify-center mb-6">
              <Truck className="text-sunny-yellow" size={32} />
            </div>
            <h3 className="font-headline font-bold text-lg text-earthy-green mb-2">Circuit Court</h3>
            <p className="text-sm text-on-surface-variant">Moins de 50km entre le champ et votre assiette.</p>
          </div>
          <div className="flex flex-col items-center text-center feature-item">
            <div className="w-16 h-16 bg-earthy-green/10 rounded-2xl flex items-center justify-center mb-6">
              <Sprout className="text-earthy-green" size={32} />
            </div>
            <h3 className="font-headline font-bold text-lg text-earthy-green mb-2">Zéro Déchet</h3>
            <p className="text-sm text-on-surface-variant">Une approche circulaire de la gastronomie.</p>
          </div>
          <div className="flex flex-col items-center text-center feature-item">
            <div className="w-16 h-16 bg-warm-terracotta/10 rounded-2xl flex items-center justify-center mb-6">
              <HeartHandshake className="text-warm-terracotta" size={32} />
            </div>
            <h3 className="font-headline font-bold text-lg text-earthy-green mb-2">Producteurs Engagés</h3>
            <p className="text-sm text-on-surface-variant">Soutien direct aux petites exploitations locales.</p>
          </div>
          <div className="flex flex-col items-center text-center feature-item">
            <div className="w-16 h-16 bg-moss/20 rounded-2xl flex items-center justify-center mb-6">
              <Calendar className="text-moss" size={32} />
            </div>
            <h3 className="font-headline font-bold text-lg text-earthy-green mb-2">100% Saisonnier</h3>
            <p className="text-sm text-on-surface-variant">Le respect absolu des cycles de la terre.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
