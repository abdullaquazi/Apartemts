import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import type { ResidenceConfig } from '../data/property';

interface VideoTourModalProps {
  residence: ResidenceConfig | null;
  onClose: () => void;
}

export function VideoTourModal({ residence, onClose }: VideoTourModalProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    setFrameIndex(0);
    setPlaying(true);
  }, [residence]);

  useEffect(() => {
    if (!residence) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setFrameIndex((i) => (i + 1) % residence.photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setFrameIndex((i) => (i - 1 + residence.photos.length) % residence.photos.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [residence, onClose]);

  useEffect(() => {
    if (!residence || residence.youtubeId || !playing) return;
    const timer = window.setInterval(() => {
      setFrameIndex((i) => (i + 1) % residence.photos.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [residence, playing]);

  if (!residence) return null;

  const currentPhoto = residence.photos[frameIndex] ?? residence.photos[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F2138]/95 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${residence.type} Video Tour`}
    >
      <div className="w-full max-w-5xl bg-[#0F2138] border border-white/20 text-white">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
          <div>
            <p className="font-ui text-[10px] tracking-[0.22em] uppercase text-[#6FA3D2]">
              Walkthrough Tour
            </p>
            <h3 className="font-ui text-sm sm:text-base font-medium">
              {residence.type} · {residence.area}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-white/75 hover:text-white cursor-pointer"
            aria-label="Close video tour"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {residence.youtubeId ? (
          <div className="aspect-video w-full bg-black">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${residence.youtubeId}?autoplay=1&rel=0`}
              title={`${residence.type} Video Tour`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="relative aspect-video w-full bg-[#162C47] overflow-hidden">
            <img
              src={currentPhoto.src}
              alt={currentPhoto.label}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F2138]/85 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between gap-4">
              <div>
                <p className="font-ui text-[10px] tracking-[0.22em] uppercase text-[#6FA3D2]">
                  Scene {frameIndex + 1} of {residence.photos.length}
                </p>
                <p className="font-editorial text-xl sm:text-2xl text-white">
                  {currentPhoto.label}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFrameIndex(
                      (i) => (i - 1 + residence.photos.length) % residence.photos.length,
                    )
                  }
                  className="p-2.5 border border-white/30 bg-[#0F2138]/70 text-white hover:bg-white hover:text-[#0F2138] transition-colors cursor-pointer"
                  aria-label="Previous scene"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="p-2.5 border border-white/30 bg-[#0F2138]/70 text-white hover:bg-white hover:text-[#0F2138] transition-colors cursor-pointer"
                  aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}
                >
                  {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setFrameIndex((i) => (i + 1) % residence.photos.length)}
                  className="p-2.5 border border-white/30 bg-[#0F2138]/70 text-white hover:bg-white hover:text-[#0F2138] transition-colors cursor-pointer"
                  aria-label="Next scene"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
