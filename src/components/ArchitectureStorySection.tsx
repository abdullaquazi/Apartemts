import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROPERTY } from '../data/property';

gsap.registerPlugin(ScrollTrigger);

export function ArchitectureStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const stages = PROPERTY.architectureStages;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 640px)', () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=200%',
        pin: true,
        anticipatePin: 1,
        scrub: 0.3,
        onUpdate: (self) => {
          const idx = Math.min(
            stages.length - 1,
            Math.floor(self.progress * stages.length),
          );
          setActiveIndex(idx);
        },
      });
    });

    mm.add('(max-width: 639px)', () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=115%',
        pin: true,
        anticipatePin: 1,
        scrub: 0.3,
        onUpdate: (self) => {
          const idx = Math.min(
            stages.length - 1,
            Math.floor(self.progress * stages.length),
          );
          setActiveIndex(idx);
        },
      });
    });

    return () => mm.revert();
  }, [stages.length]);

  const activeStage = stages[activeIndex];

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="bg-[#0F2138] text-white min-h-[100svh] w-full flex flex-col justify-center py-12 sm:py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">
        <div className="flex items-end justify-between border-b border-white/15 pb-4 sm:pb-6 mb-6 sm:mb-10">
          <div>
            <p className="font-ui text-[11px] tracking-[0.24em] uppercase text-[#6FA3D2] mb-2">
              02 · Architecture Story
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl lg:text-5xl font-normal text-white">
              Shared Elevated Spaces
            </h2>
          </div>
          <div className="font-ui text-xs tracking-[0.2em] text-[#6FA3D2]">
            {activeIndex + 1} / {stages.length}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
          {/* Stacked Cross-Fading Photo */}
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/11] bg-[#162C47] overflow-hidden border border-white/15">
              {stages.map((stage, idx) => (
                <img
                  key={stage.number}
                  src={stage.image}
                  alt={stage.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
                    idx === activeIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0F2138]/85 to-transparent p-4 sm:p-6">
                <p className="font-ui text-[10px] tracking-[0.24em] uppercase text-[#6FA3D2]">
                  {activeStage.number} · {activeStage.subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Desktop/iPad Vertical Stage List */}
          <div className="hidden sm:flex lg:col-span-5 flex-col divide-y divide-white/15 border-t border-b border-white/15">
            {stages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left py-5 transition-colors cursor-pointer ${
                    isActive ? 'opacity-100' : 'opacity-45 hover:opacity-75'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-ui text-xs tracking-[0.2em] uppercase text-[#6FA3D2]">
                      {stage.number} · {stage.title}
                    </span>
                  </div>
                  <p
                    className={`font-copy text-sm text-white/80 leading-relaxed mt-2 transition-all duration-300 ${
                      isActive ? 'block' : 'hidden lg:block lg:line-clamp-1'
                    }`}
                  >
                    {stage.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Mobile Compact Step Pills + Active Stage Description */}
          <div className="sm:hidden space-y-4">
            <div className="grid grid-cols-4 gap-2">
              {stages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`py-2 text-center font-ui text-xs tracking-[0.18em] border rounded-none transition-colors ${
                      isActive
                        ? 'bg-[#6FA3D2] text-[#0F2138] border-[#6FA3D2] font-semibold'
                        : 'bg-transparent text-white/70 border-white/20'
                    }`}
                  >
                    {stage.number}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-white/15 pt-3">
              <h3 className="font-ui text-sm tracking-[0.14em] uppercase text-[#6FA3D2] mb-1.5">
                {activeStage.number} · {activeStage.title}
              </h3>
              <p className="font-copy text-xs text-white/80 leading-relaxed">
                {activeStage.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
