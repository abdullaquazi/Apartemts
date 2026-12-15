import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';
import { PROPERTY } from '../data/property';

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        wordsRef.current,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform,opacity',
        },
      )
        .fromTo(
          subRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform,opacity',
          },
          '-=0.45',
        )
        .fromTo(
          ctaRef.current,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform,opacity',
          },
          '-=0.4',
        )
        .fromTo(
          scrollHintRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'opacity',
          },
          '+=0.15',
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const words = PROPERTY.hero.headline.split(' ');

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden bg-[#0F2138]"
    >
      <img
        src={PROPERTY.hero.image}
        alt={`${PROPERTY.fullName} aerial architectural view`}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2138]/85 via-[#0F2138]/35 to-[#0F2138]/45" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-[#6FA3D2] mb-4">
            {PROPERTY.subtitle}
          </p>

          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.04] font-normal text-white tracking-[-0.01em] mb-6">
            {words.map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
                <span
                  ref={(el) => {
                    if (el) wordsRef.current[idx] = el;
                  }}
                  className="inline-block"
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p
            ref={subRef}
            className="font-copy text-sm sm:text-base text-white/85 max-w-xl leading-relaxed mb-8"
          >
            {PROPERTY.hero.subcopy}
          </p>

          <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('#introduction')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F7F9FC] text-[#0F2138] font-ui text-xs tracking-[0.18em] uppercase rounded-none hover:bg-[#6FA3D2] hover:text-[#0F2138] transition-colors cursor-pointer"
            >
              Explore
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center justify-center px-7 py-3.5 border border-white/60 text-white font-ui text-xs tracking-[0.18em] uppercase rounded-none hover:bg-white hover:text-[#0F2138] transition-colors cursor-pointer"
            >
              Enquire
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollHintRef}
        className="hidden sm:flex items-center gap-3 absolute right-8 lg:right-12 bottom-10 z-10 text-white/70"
      >
        <span className="font-ui text-[10px] tracking-[0.26em] uppercase">Scroll to discover</span>
        <span className="w-10 h-px bg-[#6FA3D2]" />
      </div>
    </section>
  );
}
