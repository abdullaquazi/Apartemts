import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PROPERTY } from '../data/property';

type FilterTab = 'All' | 'Exterior' | 'Amenities';

export function GallerySection() {
  const [filter, setFilter] = useState<FilterTab>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const items =
    filter === 'All'
      ? PROPERTY.gallery
      : PROPERTY.gallery.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + items.length) % items.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  const activeLightbox = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section id="gallery" className="bg-[#0F2138] text-white py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/15 pb-8 mb-10">
          <div>
            <p className="font-ui text-[11px] tracking-[0.24em] uppercase text-[#6FA3D2] mb-3">
              04 · Exterior & Amenities Gallery
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-white">
              Architecture & Light
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {(['All', 'Exterior', 'Amenities'] as FilterTab[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setFilter(tab);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2 font-ui text-xs tracking-[0.16em] uppercase border rounded-none transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#6FA3D2] text-[#0F2138] border-[#6FA3D2] font-semibold'
                      : 'bg-transparent text-white/75 border-white/20 hover:border-white/50'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Grid on both Mobile & Desktop */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group text-left focus:outline-none cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full bg-[#162C47] border border-white/15 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="mt-2.5 sm:mt-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span className="font-ui text-xs sm:text-sm text-white group-hover:text-[#6FA3D2] transition-colors">
                  {item.title}
                </span>
                <span className="font-ui text-[10px] tracking-[0.18em] uppercase text-[#6FA3D2]">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Animated Lightbox */}
      {activeLightbox && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0F2138]/96 flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(delta) > 45) {
              if (delta < 0) {
                setLightboxIdx((lightboxIdx + 1) % items.length);
              } else {
                setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
              }
            }
            touchStartX.current = null;
          }}
        >
          <div className="flex items-center justify-between text-white">
            <span className="font-ui text-xs tracking-[0.2em] uppercase text-[#6FA3D2]">
              {lightboxIdx + 1} / {items.length} · {activeLightbox.category}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="p-2 text-white/75 hover:text-white cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4">
            <img
              src={activeLightbox.src}
              alt={activeLightbox.title}
              className="max-h-[75vh] max-w-full object-contain border border-white/15"
            />
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-4 text-white">
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl">{activeLightbox.title}</h3>
              <p className="font-copy text-xs sm:text-sm text-white/70">{activeLightbox.caption}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx - 1 + items.length) % items.length)}
                className="p-3 border border-white/25 hover:bg-white hover:text-[#0F2138] transition-colors cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % items.length)}
                className="p-3 border border-white/25 hover:bg-white hover:text-[#0F2138] transition-colors cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
