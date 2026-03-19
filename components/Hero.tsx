'use client';

import Image from 'next/image';
import { Leaf } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function MagneticButton({ children, className, ...props }: any) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const xTo = gsap.quickTo(button, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
    const yTo = gsap.quickTo(button, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = button.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      
      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

      if (distance < 120) {
        xTo(distanceX * 0.3);
        yTo(distanceY * 0.3);
      } else {
        xTo(0);
        yTo(0);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <button ref={buttonRef} className={className} {...props}>
      {children}
    </button>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Animation
      const introTl = gsap.timeline();
      introTl.from('.hero-text > *', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
      })
      .from('.mosaic-image', {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'back.out(1.2)',
      }, "-=0.8")
      .from('.quote-box', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
      }, "-=1");

      // IMMERSIVE 3D FOLD TRANSITION
      // Au lieu de zoomer et casser la grille, on bascule toute la section en 3D
      gsap.to('.hero-inner', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
        scale: 0.85,
        rotationX: 8,
        y: 100,
        opacity: 0,
        transformOrigin: "center top",
        ease: "none"
      });

      // Effet de lévitation asynchrone sur les images
      gsap.to('.mosaic-image', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
        y: (i) => (i + 1) * -60,
        rotationY: (i) => (i % 2 === 0 ? 4 : -4),
        ease: "none"
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center px-6 overflow-hidden pt-24 bg-background" style={{ perspective: '1500px' }}>
      <div className="hero-inner max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center" style={{ transformStyle: 'preserve-3d' }}>
        <div className="z-10 order-2 lg:order-1 hero-text">
          <span className="inline-block bg-sunny-yellow/20 text-warm-terracotta px-4 py-1 rounded-full text-sm font-bold mb-6">
            Frais • Local • Durable
          </span>
          <h1 className="font-headline text-6xl md:text-7xl font-extrabold text-earthy-green leading-[1.1] mb-6">
            Votre Table,<br />Une <span className="text-warm-terracotta">Histoire</span> de Goût
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant max-w-lg mb-10 leading-relaxed">
            Découvrez une cuisine engagée où chaque ingrédient provient directement de nos producteurs locaux. Une rencontre authentique entre la terre et votre assiette.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <MagneticButton className="bg-earthy-green text-white px-10 py-4 rounded-2xl text-lg font-bold hover:bg-leaf-green transition-colors flex items-center justify-center gap-2 group organic-shadow">
              Explorer nos menus
              <Leaf className="group-hover:translate-x-1 transition-transform" size={20} />
            </MagneticButton>
            <MagneticButton className="border-2 border-moss/30 text-earthy-green px-10 py-4 rounded-2xl text-lg font-bold hover:bg-white/50 transition-colors">
              Rencontrer nos chefs
            </MagneticButton>
          </div>
        </div>
        <div className="order-1 lg:order-2 h-[500px] lg:h-[650px] mosaic-grid relative z-20" style={{ transformStyle: 'preserve-3d' }}>
          <div className="col-span-7 row-span-8 rounded-3xl overflow-hidden organic-shadow relative mosaic-image z-30">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAad3OKY1L0RxYAZhzBrJEvFFttOMTb_pPnaTimRb4BiL8MKQ9be7FyhAvb0SMf8L0p6bsITw0d3vCcHsTAwhixJEyKBgQqwpImIdLWay8E691jmYbbCcMbwQy6PwXzIpq-aqkBdsCIwJAyfXxUkm-fVx6YNrz3JZm4qFxBNNPAfxOrYzbOxQfNS6yGudSPKbg4XQxSg86eNUy9x20WaLf6QFyafUwAGiHCG5-SatbtqmQJWkJqT7QBiichVZC-YF7rpRN0IGotWeuj"
              alt="Chef picking fresh herbs in a garden"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="col-span-5 row-span-5 rounded-3xl overflow-hidden organic-shadow translate-y-8 relative mosaic-image">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfHBcDE88tDAxtlrHYL0uV_FScqCB4bRUMUxLgNjWAO4y-ov9pf2lqrHLR2DsNrxERTAzFXK10HC-8ze8pl1K5Sb9OSP4bFgfTA18YGUT-kWMCt5DEo51bKOjCRI1HEnYBNsTlP70os57HftVhw_CeIsoOB3dPTiB_7vdUBw45ucPVUcVC7mn-wTsndVZexc0WTnKcY8MLTmltY5p46Hcrgt8LeSznPgelU20ruRg4lrb5yKsOce2ezTG6MA2bK3VrK9d57mvPxhPp"
              alt="Fresh seasonal vegetables at a market"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
              sizes="(max-width: 768px) 100vw, 30vw"
            />
          </div>
          <div className="col-span-5 row-span-6 rounded-3xl overflow-hidden organic-shadow -translate-y-4 relative mosaic-image">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfXJGXfWmXtFL14FQgjOKVozaA8v6VhgbJK6-eCgkHAdB4qaBlNhsxMj5ct58AUpzPphjPe9DahNCihxLgh5dev0LNYF6Ka8_gX2KPuoEEPIDbwoqZ_roNj36AjcKbBLHOBVyMlYPs5d4sDlEFZdfNa9tkpsXYdfLkDfIRsiJSiVIxLG6oGRS-6VZmRTadjX0uCN-rJ5_ElRd35AuiMCl8qu3UoYo7_ZJPu57ecfvX9LeLAB2QPlx9b7GQHQj14BjBYB4XIkOEtzvG"
              alt="Artisanal sourdough bread"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
              sizes="(max-width: 768px) 100vw, 30vw"
            />
          </div>
          <div className="col-span-7 row-span-4 rounded-3xl overflow-hidden organic-shadow quote-box">
            <div className="w-full h-full bg-sunny-yellow/10 flex items-center justify-center p-6 text-center">
              <p className="font-headline font-bold text-earthy-green italic text-lg">
                &quot;La nature dicte notre menu chaque matin.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
