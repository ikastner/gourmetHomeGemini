'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-content > *', {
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
    <section ref={containerRef} className="py-32 px-6">
      <div className="max-w-5xl mx-auto bg-earthy-green rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden organic-shadow">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sunny-yellow/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-warm-terracotta/20 rounded-full blur-[80px] -ml-32 -mb-32"></div>
        
        <div className="cta-content relative z-10">
          <h2 className="font-headline text-4xl md:text-6xl font-extrabold text-white mb-8">
            Rejoignez le mouvement <span className="text-sunny-yellow italic">Farm-to-Table</span>
          </h2>
          <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto">
            Recevez chaque mois nos recettes de saison et les portraits de nos producteurs locaux.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-sunny-yellow text-earthy-green px-10 py-4 rounded-2xl text-lg font-bold hover:scale-105 transition-transform organic-shadow">
              S&apos;abonner à la gazette
            </button>
            <Link href="#" className="text-white border-b border-white/30 pb-1 hover:text-sunny-yellow transition-colors font-bold">
              Voir nos engagements
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
