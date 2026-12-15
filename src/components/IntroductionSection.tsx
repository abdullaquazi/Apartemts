import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROPERTY } from '../data/property';

gsap.registerPlugin(ScrollTrigger);

export function IntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      gsap.fromTo(
        svgWrapRef.current,
        { y: 28 },
        {
          y: -28,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="introduction"
      ref={sectionRef}
      className="bg-[#F7F9FC] text-[#0F2138] py-20 sm:py-28 lg:py-36 border-b border-[#D6E0EC]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div ref={svgWrapRef} className="border border-[#D6E0EC] bg-[#E9EFF7] p-4 sm:p-6">
              <img
                src={PROPERTY.introduction.elevationSvg}
                alt={`${PROPERTY.fullName} architectural elevation`}
                className="w-full h-auto block"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="font-ui text-[11px] tracking-[0.24em] uppercase text-[#25588A] mb-4">
              {PROPERTY.introduction.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.1] text-[#0F2138] mb-8">
              {PROPERTY.introduction.title}
            </h2>

            <div className="space-y-5 font-copy text-sm sm:text-base text-[#0F2138]/80 leading-relaxed max-w-2xl mb-12">
              {PROPERTY.introduction.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-[#D6E0EC]">
              {PROPERTY.introduction.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-5 sm:pr-6 border-b sm:border-b-0 sm:border-r last:border-r-0 border-[#D6E0EC] sm:pl-6 first:pl-0"
                >
                  <p className="font-ui text-[10px] tracking-[0.2em] uppercase text-[#25588A] mb-1.5">
                    {fact.label}
                  </p>
                  <p className="font-ui text-sm font-medium text-[#0F2138]">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
