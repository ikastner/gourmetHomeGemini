'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Chefs() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.chefs-header > *', {
        scrollTrigger: {
          trigger: '.chefs-header',
          start: 'top 85%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
      });

      gsap.from('.chef-card', {
        scrollTrigger: {
          trigger: '.chefs-container',
          start: 'top 70%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 chefs-header">
          <div>
            <span className="font-bold text-warm-terracotta uppercase tracking-widest text-sm mb-4 block">
              Les Visages de Gourmet&apos;Home
            </span>
            <h2 className="font-headline text-5xl font-extrabold text-earthy-green">
              Nos Artisans du Goût
            </h2>
          </div>
          <button className="text-earthy-green font-bold flex items-center gap-2 group border-b-2 border-sunny-yellow pb-1">
            Découvrir tous les chefs
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>
        <div className="grid md:grid-cols-2 gap-16 chefs-container">
          <div className="group chef-card">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden mb-8 organic-shadow relative">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfHBcDE88tDAxtlrHYL0uV_FScqCB4bRUMUxLgNjWAO4y-ov9pf2lqrHLR2DsNrxERTAzFXK10HC-8ze8pl1K5Sb9OSP4bFgfTA18YGUT-kWMCt5DEo51bKOjCRI1HEnYBNsTlP70os57HftVhw_CeIsoOB3dPTiB_7vdUBw45ucPVUcVC7mn-wTsndVZexc0WTnKcY8MLTmltY5p46Hcrgt8LeSznPgelU20ruRg4lrb5yKsOce2ezTG6MA2bK3VrK9d57mvPxhPp"
                alt="Portrait of a passionate chef in organic kitchen"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <h4 className="font-headline text-3xl font-extrabold text-earthy-green mb-2">Chef Julien Marot</h4>
            <p className="font-bold text-warm-terracotta mb-4">Maitre du Végétal & Sourcing Local</p>
            <p className="text-on-surface-variant italic text-lg leading-relaxed">
              &quot;Ma mission est simple : faire en sorte que vous puissiez goûter la rosée du matin dans chaque légume que je prépare.&quot;
            </p>
          </div>
          <div className="group md:mt-24 chef-card">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden mb-8 organic-shadow relative">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfXJGXfWmXtFL14FQgjOKVozaA8v6VhgbJK6-eCgkHAdB4qaBlNhsxMj5ct58AUpzPphjPe9DahNCihxLgh5dev0LNYF6Ka8_gX2KPuoEEPIDbwoqZ_roNj36AjcKbBLHOBVyMlYPs5d4sDlEFZdfNa9tkpsXYdfLkDfIRsiJSiVIxLG6oGRS-6VZmRTadjX0uCN-rJ5_ElRd35AuiMCl8qu3UoYo7_ZJPu57ecfvX9LeLAB2QPlx9b7GQHQj14BjBYB4XIkOEtzvG"
                alt="Chef working with artisanal produce"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <h4 className="font-headline text-3xl font-extrabold text-earthy-green mb-2">Cheffe Clara Vallet</h4>
            <p className="font-bold text-warm-terracotta mb-4">Gastronomie Rustique & Fermentations</p>
            <p className="text-on-surface-variant italic text-lg leading-relaxed">
              &quot;Je cuisine des histoires d&apos;autrefois avec les produits d&apos;aujourd&apos;hui, pour une expérience qui réchauffe l&apos;âme.&quot;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
