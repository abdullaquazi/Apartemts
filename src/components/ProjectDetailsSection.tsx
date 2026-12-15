import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROPERTY } from '../data/property';

gsap.registerPlugin(ScrollTrigger);

export function ProjectDetailsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      PROPERTY.projectMetrics.forEach((metric, idx) => {
        const el = numberRefs.current[idx];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: metric.target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val).toLocaleString('en-IN')}${metric.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="details"
      ref={sectionRef}
      className="bg-[#F7F9FC] text-[#0F2138] py-20 sm:py-28 lg:py-32 border-b border-[#D6E0EC]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-12 sm:mb-16">
          <p className="font-ui text-[11px] tracking-[0.24em] uppercase text-[#25588A] mb-3">
            05 · Project Details
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#0F2138]">
            Specifications & Amenities
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D6E0EC] mb-16">
          {PROPERTY.projectMetrics.map((metric, idx) => (
            <div key={metric.label} className="p-6 sm:p-8 border-r border-b border-[#D6E0EC]">
              <span
                ref={(el) => {
                  if (el) numberRefs.current[idx] = el;
                }}
                className="block font-editorial text-3xl sm:text-5xl text-[#0F2138] mb-2"
              >
                {metric.target.toLocaleString('en-IN')}
                {metric.suffix}
              </span>
              <span className="font-ui text-[11px] tracking-[0.18em] uppercase text-[#25588A]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <h3 className="font-ui text-xs tracking-[0.2em] uppercase text-[#25588A] mb-3">
              Verified Building Amenities
            </h3>
            <p className="font-copy text-sm text-[#0F2138]/75 leading-relaxed">
              Every residence at {PROPERTY.fullName} includes access to thoughtfully planned
              rooftop, wellness, and community facilities engineered for long-term reliability.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-[#D6E0EC]">
            {PROPERTY.buildingAmenities.map((amenity, idx) => (
              <div
                key={amenity}
                className="py-4 sm:px-4 border-b border-[#D6E0EC] flex items-center gap-4"
              >
                <span className="font-ui text-[11px] tracking-[0.18em] text-[#25588A]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-copy text-sm text-[#0F2138]">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
