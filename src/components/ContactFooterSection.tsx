import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { PROPERTY } from '../data/property';

export function ContactFooterSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [configuration, setConfiguration] = useState('3 BHK Apartment (1,875 sq ft)');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${PROPERTY.developer},`,
      `I would like to enquire about ${PROPERTY.fullName} (${configuration}).`,
      name ? `Name: ${name}` : '',
      phone ? `Phone: ${phone}` : '',
      notes ? `Message: ${notes}` : '',
    ].filter(Boolean);

    const url = `${PROPERTY.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const scrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section id="contact" className="bg-[#0F2138] text-white py-20 sm:py-28 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="font-ui text-[11px] tracking-[0.24em] uppercase text-[#6FA3D2] mb-3">
                07 · Contact
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-white leading-[1.08] mb-6">
                Your Next Chapter Starts Here.
              </h2>
              <p className="font-copy text-sm sm:text-base text-white/75 leading-relaxed mb-10">
                Schedule a private site walkthrough or request floor-plan availability directly
                with our residential advisory team.
              </p>

              <div className="space-y-4 border-t border-white/15 pt-8">
                <a
                  href={PROPERTY.phoneHref}
                  className="flex items-center gap-3 text-white/90 hover:text-[#6FA3D2] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6FA3D2]" />
                  <span className="font-ui text-sm tracking-[0.06em]">
                    {PROPERTY.phoneDisplay}
                  </span>
                </a>

                <a
                  href={PROPERTY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/90 hover:text-[#6FA3D2] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#6FA3D2]" />
                  <span className="font-ui text-sm tracking-[0.06em]">
                    WhatsApp Advisory Desk
                  </span>
                </a>

                <a
                  href={`mailto:${PROPERTY.email}`}
                  className="flex items-center gap-3 text-white/90 hover:text-[#6FA3D2] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#6FA3D2]" />
                  <span className="font-ui text-sm tracking-[0.04em]">{PROPERTY.email}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="bg-[#162C47] border border-white/15 p-6 sm:p-10 space-y-7"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-ui text-[10px] tracking-[0.2em] uppercase text-[#6FA3D2] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-transparent border-b border-white/25 py-2.5 text-base sm:text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#6FA3D2] rounded-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block font-ui text-[10px] tracking-[0.2em] uppercase text-[#6FA3D2] mb-2"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 99999999----"
                      className="w-full bg-transparent border-b border-white/25 py-2.5 text-base sm:text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#6FA3D2] rounded-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-config"
                    className="block font-ui text-[10px] tracking-[0.2em] uppercase text-[#6FA3D2] mb-2"
                  >
                    Preferred Residence
                  </label>
                  <select
                    id="enquiry-config"
                    value={configuration}
                    onChange={(e) => setConfiguration(e.target.value)}
                    className="w-full bg-[#162C47] border-b border-white/25 py-2.5 text-base sm:text-sm text-white focus:outline-none focus:border-[#6FA3D2] rounded-none"
                  >
                    <option value="2 BHK Apartment (1,320 sq ft)">
                      2 BHK Apartment (1,320 sq ft)
                    </option>
                    <option value="3 BHK Apartment (1,875 sq ft)">
                      3 BHK Apartment (1,875 sq ft)
                    </option>
                    <option value="4 BHK Apartment (3,270 sq ft)">
                      4 BHK Apartment (3,270 sq ft)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block font-ui text-[10px] tracking-[0.2em] uppercase text-[#6FA3D2] mb-2"
                  >
                    Notes (Optional)
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred visit date or floor preference"
                    className="w-full bg-transparent border-b border-white/25 py-2.5 text-base sm:text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#6FA3D2] rounded-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#6FA3D2] text-[#0F2138] font-ui text-xs tracking-[0.18em] uppercase font-semibold rounded-none hover:bg-[#F7F9FC] transition-colors cursor-pointer"
                >
                  Continue on WhatsApp
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0A1626] text-white/75 border-t border-white/10 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-4">
              <p className="font-ui text-base font-semibold tracking-[0.26em] uppercase text-white">
                {PROPERTY.brandName}
              </p>
              <p className="font-ui text-[10px] tracking-[0.22em] uppercase text-[#6FA3D2] mt-1 mb-4">
                {PROPERTY.developer}
              </p>
              <p className="font-copy text-xs text-white/60 leading-relaxed max-w-xs">
                {PROPERTY.address}
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="font-ui text-[10px] tracking-[0.22em] uppercase text-[#6FA3D2] mb-4">
                Navigation
              </p>
              <ul className="space-y-2 font-ui text-xs tracking-[0.12em] uppercase">
                {[
                  ['Introduction', '#introduction'],
                  ['Architecture', '#architecture'],
                  ['Residences', '#residences'],
                  ['Gallery', '#gallery'],
                  ['Location', '#location'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(href);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="font-ui text-[10px] tracking-[0.22em] uppercase text-[#6FA3D2] mb-4">
                Connect
              </p>
              <div className="space-y-2 font-copy text-xs">
                <p>
                  <a href={PROPERTY.phoneHref} className="hover:text-white transition-colors">
                    {PROPERTY.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={PROPERTY.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Direct
                  </a>
                </p>
                <p>
                  <a href={`mailto:${PROPERTY.email}`} className="hover:text-white transition-colors">
                    {PROPERTY.email}
                  </a>
                </p>
                <div className="flex items-center gap-4 pt-2 font-ui text-[10px] tracking-[0.18em] uppercase">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#6FA3D2] transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#6FA3D2] transition-colors"
                  >
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-copy text-[11px] text-white/45">
            <p>
              © {new Date().getFullYear()} {PROPERTY.developer}. All rights reserved.
            </p>
            <p>{PROPERTY.city}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
