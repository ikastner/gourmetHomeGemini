'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.phil-header > *', {
        scrollTrigger: {
          trigger: '.phil-header',
          start: 'top 85%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
      });

      gsap.from('.phil-card', {
        scrollTrigger: {
          trigger: '.phil-cards-container',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center max-w-3xl mx-auto phil-header">
          <span className="font-bold text-warm-terracotta uppercase tracking-widest text-sm mb-4 block">
            Notre Philosophie
          </span>
          <h2 className="font-headline text-5xl font-extrabold text-earthy-green">
            Des Ingrédients Locaux,<br />Des Chefs Passionnés
          </h2>
          <p className="mt-6 text-on-surface-variant text-lg">
            Nous ne nous contentons pas de cuisiner. Nous tissons des liens entre les artisans de la terre et les amateurs de saveurs authentiques.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-12 phil-cards-container">
          <div className="bg-surface p-10 rounded-[2.5rem] border border-moss/10 transition-transform hover:-translate-y-2 phil-card">
            <h4 className="font-headline text-2xl font-bold mb-4 text-warm-terracotta">La Cueillette</h4>
            <p className="text-on-surface-variant leading-relaxed">
              Chaque matin, nos chefs parcourent les marchés et les fermes partenaires pour sélectionner ce que la terre offre de meilleur.
            </p>
          </div>
          <div className="bg-surface p-10 rounded-[2.5rem] border border-moss/10 transition-transform hover:-translate-y-2 phil-card">
            <h4 className="font-headline text-2xl font-bold mb-4 text-warm-terracotta">L&apos;Alchimie</h4>
            <p className="text-on-surface-variant leading-relaxed">
              Une cuisine brute, où le produit est roi, sublimé par des techniques ancestrales et une créativité sans limite.
            </p>
          </div>
          <div className="bg-surface p-10 rounded-[2.5rem] border border-moss/10 transition-transform hover:-translate-y-2 phil-card">
            <h4 className="font-headline text-2xl font-bold mb-4 text-warm-terracotta">Le Partage</h4>
            <p className="text-on-surface-variant leading-relaxed">
              Plus qu&apos;un repas, c&apos;est un moment d&apos;échange où le chef raconte l&apos;origine de chaque bouchée servie à votre table.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
