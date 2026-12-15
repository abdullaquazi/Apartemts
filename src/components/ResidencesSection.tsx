import { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Play } from 'lucide-react';
import { PROPERTY, type ResidenceConfig } from '../data/property';
import { VideoTourModal } from './VideoTourModal';

function ResidenceShowcase({
  residence,
  reversed,
  onOpenTour,
}: {
  residence: ResidenceConfig;
  reversed: boolean;
  onOpenTour: (res: ResidenceConfig) => void;
}) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const currentPhoto = residence.photos[activePhotoIdx] ?? residence.photos[0];

  const handlePrev = () => {
    setActivePhotoIdx((prev) => (prev - 1 + residence.photos.length) % residence.photos.length);
  };

  const handleNext = () => {
    setActivePhotoIdx((prev) => (prev + 1) % residence.photos.length);
  };

  const waHref = `${PROPERTY.whatsappUrl}?text=${encodeURIComponent(residence.whatsappMessage)}`;

  return (
    <article className="py-14 sm:py-20 border-b border-[#D6E0EC] last:border-b-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Image & Thumbnail Column */}
        <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="relative aspect-[16/10] w-full bg-[#E9EFF7] border border-[#D6E0EC] overflow-hidden">
            <img
              src={currentPhoto.src}
              alt={`${residence.type} — ${currentPhoto.label}`}
              className="w-full h-full object-cover"
            />

            {/* Mobile Arrow Controls */}
            <div className="sm:hidden absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 pointer-events-none">
              <button
                type="button"
                onClick={handlePrev}
                className="pointer-events-auto p-2 bg-[#0F2138]/75 text-white border border-white/25"
                aria-label="Previous interior photo"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="pointer-events-auto p-2 bg-[#0F2138]/75 text-white border border-white/25"
                aria-label="Next interior photo"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0F2138]/80 to-transparent px-4 py-3 flex items-center justify-between text-white">
              <span className="font-ui text-xs tracking-[0.14em] uppercase">
                {currentPhoto.label}
              </span>
              <span className="font-ui text-[11px] tracking-[0.18em] text-[#6FA3D2]">
                {activePhotoIdx + 1} / {residence.photos.length}
              </span>
            </div>
          </div>

          {/* 4-Column Thumbnail Grid (Desktop & Mobile) */}
          <div className="grid grid-cols-4 gap-2 mt-2">
            {residence.photos.map((photo, idx) => {
              const isSelected = idx === activePhotoIdx;
              return (
                <button
                  key={`${residence.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`relative aspect-[16/10] overflow-hidden border transition-opacity cursor-pointer ${
                    isSelected
                      ? 'border-[#0F2138] opacity-100 ring-1 ring-[#0F2138]'
                      : 'border-[#D6E0EC] opacity-65 hover:opacity-100'
                  }`}
                  aria-label={`View ${photo.label}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.label}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Details & Specs Column */}
        <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
          <p className="font-ui text-[11px] tracking-[0.22em] uppercase text-[#25588A] mb-2">
            {residence.area}
          </p>
          <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-[#0F2138] mb-3">
            {residence.type}
          </h3>
          <p className="font-ui text-xs tracking-[0.12em] uppercase text-[#0F2138]/60 mb-5">
            {residence.tagline}
          </p>
          <p className="font-copy text-sm sm:text-base text-[#0F2138]/80 leading-relaxed mb-8">
            {residence.description}
          </p>

          <div className="grid grid-cols-2 border-t border-l border-[#D6E0EC] mb-8">
            {residence.specs.map((spec) => (
              <div
                key={spec.label}
                className="p-4 border-r border-b border-[#D6E0EC] bg-[#F7F9FC]"
              >
                <p className="font-ui text-[10px] tracking-[0.18em] uppercase text-[#25588A] mb-1">
                  {spec.label}
                </p>
                <p className="font-ui text-xs sm:text-sm font-medium text-[#0F2138]">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#0F2138] text-[#F7F9FC] font-ui text-xs tracking-[0.16em] uppercase rounded-none hover:bg-[#25588A] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Enquiry
            </a>

            <button
              type="button"
              onClick={() => onOpenTour(residence)}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#0F2138] text-[#0F2138] font-ui text-xs tracking-[0.16em] uppercase rounded-none hover:bg-[#0F2138] hover:text-[#F7F9FC] transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              Video Tour
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ResidencesSection() {
  const [tourResidence, setTourResidence] = useState<ResidenceConfig | null>(null);

  return (
    <section
      id="residences"
      className="bg-[#F7F9FC] text-[#0F2138] py-20 sm:py-28 lg:py-32 border-b border-[#D6E0EC]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="border-b border-[#D6E0EC] pb-8 mb-4">
          <p className="font-ui text-[11px] tracking-[0.24em] uppercase text-[#25588A] mb-3">
            03 · Residential Spaces
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#0F2138]">
            Tailored Floor Plans
          </h2>
        </div>

        <div>
          {PROPERTY.residences.map((residence, idx) => (
            <ResidenceShowcase
              key={residence.id}
              residence={residence}
              reversed={idx % 2 === 1}
              onOpenTour={setTourResidence}
            />
          ))}
        </div>
      </div>

      <VideoTourModal residence={tourResidence} onClose={() => setTourResidence(null)} />
    </section>
  );
}
