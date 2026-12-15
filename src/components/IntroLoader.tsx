import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROPERTY } from '../data/property';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const curtainRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      tl.fromTo(
        textRef.current,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          force3D: true,
        },
      )
        .to(textRef.current, {
          opacity: 0,
          y: -10,
          duration: 0.35,
          delay: 0.35,
          ease: 'power2.in',
          force3D: true,
        })
        .to(curtainRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: 'expo.inOut',
          force3D: true,
          clearProps: 'transform',
        });
    });

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={curtainRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2138] text-[#F7F9FC] pointer-events-auto"
      aria-hidden="true"
    >
      <div ref={textRef} className="text-center px-6">
        <p className="font-ui text-xs sm:text-sm tracking-[0.35em] uppercase text-[#6FA3D2]">
          {PROPERTY.brandName} — {PROPERTY.subtitle}
        </p>
      </div>
    </div>
  );
}
