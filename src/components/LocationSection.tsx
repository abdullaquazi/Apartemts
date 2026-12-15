import { ArrowUpRight, MapPin } from 'lucide-react';
import { PROPERTY } from '../data/property';

const LANDMARKS = [
  { name: 'Coastal Promenade & Harbor', distance: '4 mins' },
  { name: 'City Center & Retail District', distance: '7 mins' },
  { name: 'Multi-Specialty Medical Hub', distance: '9 mins' },
  { name: 'Mangalore International Airport', distance: '25 mins' },
];

export function LocationSection() {
  return (
    <section
      id="location"
      className="bg-[#E9EFF7] text-[#0F2138] py-20 sm:py-28 lg:py-32 border-b border-[#D6E0EC]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="font-ui text-[11px] tracking-[0.24em] uppercase text-[#25588A] mb-3">
              06 · Location
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#0F2138] mb-6">
              Harborview Road, Mangalore
            </h2>
            <p className="font-copy text-sm sm:text-base text-[#0F2138]/80 leading-relaxed mb-8 max-w-xl">
              Positioned along a quiet residential corridor in Mangalore, {PROPERTY.fullName}{' '}
              connects effortlessly to coastal promenades, established schools, healthcare, and
              the city’s commercial spine.
            </p>

            <div className="flex items-start gap-3 border-t border-b border-[#C8D6E6] py-5 mb-8">
              <MapPin className="w-5 h-5 text-[#25588A] shrink-0 mt-0.5" />
              <div>
                <p className="font-ui text-xs tracking-[0.16em] uppercase text-[#25588A] mb-1">
                  Site Address
                </p>
                <p className="font-ui text-sm sm:text-base font-medium text-[#0F2138]">
                  {PROPERTY.address}
                </p>
              </div>
            </div>

            <a
              href={PROPERTY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#0F2138] text-[#F7F9FC] font-ui text-xs tracking-[0.18em] uppercase rounded-none hover:bg-[#25588A] transition-colors"
            >
              Get Directions
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#F7F9FC] border border-[#C8D6E6] p-6 sm:p-10">
              <div className="aspect-[16/10] w-full mb-8 overflow-hidden border border-[#D6E0EC]">
                <img
                  src="/assets/exterior-night.jpg"
                  alt={`${PROPERTY.fullName} evening facade on Harborview Road`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <p className="font-ui text-[10px] tracking-[0.22em] uppercase text-[#25588A] mb-4">
                Connectivity & Drive Times
              </p>
              <div className="divide-y divide-[#D6E0EC] border-t border-b border-[#D6E0EC]">
                {LANDMARKS.map((item) => (
                  <div key={item.name} className="py-3.5 flex items-center justify-between gap-4">
                    <span className="font-copy text-sm text-[#0F2138]">{item.name}</span>
                    <span className="font-ui text-xs tracking-[0.14em] uppercase text-[#25588A]">
                      {item.distance}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
