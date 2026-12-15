import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROPERTY } from '../data/property';

const NAV_LINKS = [
  { label: 'Introduction', href: '#introduction' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Residences', href: '#residences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F7F9FC] text-[#0F2138] border-b border-[#D6E0EC]'
          : 'bg-transparent text-white border-b border-white/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-18 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex flex-col leading-none group"
        >
          <span className="font-ui text-sm sm:text-base font-semibold tracking-[0.26em] uppercase">
            {PROPERTY.brandName}
          </span>
          <span
            className={`font-ui text-[9px] tracking-[0.22em] uppercase mt-1 transition-colors ${
              scrolled ? 'text-[#25588A]' : 'text-[#6FA3D2]'
            }`}
          >
            Residences
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className={`font-ui text-xs tracking-[0.16em] uppercase transition-colors ${
                scrolled
                  ? 'text-[#0F2138]/75 hover:text-[#0F2138]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-ui tracking-[0.16em] uppercase border rounded-none transition-colors ${
              scrolled
                ? 'border-[#0F2138] text-[#0F2138] hover:bg-[#0F2138] hover:text-[#F7F9FC]'
                : 'border-white/60 text-white hover:bg-white hover:text-[#0F2138]'
            }`}
          >
            Enquire
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2 -mr-2"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#F7F9FC] text-[#0F2138] border-t border-[#D6E0EC] px-5 py-6 space-y-4">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="block font-ui text-xs tracking-[0.18em] uppercase py-2 border-b border-[#D6E0EC]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="block w-full text-center py-3 bg-[#0F2138] text-[#F7F9FC] font-ui text-xs tracking-[0.18em] uppercase rounded-none"
          >
            Enquire
          </a>
        </div>
      )}
    </header>
  );
}
