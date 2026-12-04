import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {MonogramLogo} from './MonogramLogo';

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Skills', href: '#skills'},
  {label: 'Portfolio', href: '#portfolio'},
  {label: 'Process', href: '#process'},
  {label: 'Certifications', href: '#certifications'},
  {label: 'Testimonials', href: '#testimonials'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F2EBDD]/95 backdrop-blur-md border-b border-[#173D32]/12 shadow-xs'
          : 'bg-[#173D32] border-b border-[#D6C8A9]/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className={`flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            scrolled
              ? 'text-[#173D32] focus-visible:outline-[#173D32]'
              : 'text-[#F2EBDD] focus-visible:outline-[#D6C8A9]'
          }`}
          aria-label="Jaisal Favas — Back to top"
        >
          <MonogramLogo className="w-8 h-8" variant={scrolled ? 'dark' : 'light'} />
          <span className="font-serif text-lg font-semibold tracking-tight">JF</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 ${
                scrolled
                  ? 'text-[#292D29]/80 hover:text-[#173D32] hover:border-[#173D32]/50'
                  : 'text-[#F2EBDD]/85 hover:text-[#F2EBDD] hover:border-[#D6C8A9]/60'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2 text-[13px] font-medium tracking-wide rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              scrolled
                ? 'bg-[#173D32] text-[#F2EBDD] hover:bg-[#245747] focus-visible:outline-[#173D32]'
                : 'bg-[#F2EBDD] text-[#173D32] hover:bg-[#D6C8A9] focus-visible:outline-[#F2EBDD]'
            }`}
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors ${
              scrolled
                ? 'text-[#173D32] hover:bg-[#173D32]/8'
                : 'text-[#F2EBDD] hover:bg-[#F2EBDD]/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#173D32] text-[#F2EBDD] border-t border-[#D6C8A9]/20"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 gap-x-6 gap-y-2"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-[#F2EBDD]/90 hover:text-[#D6C8A9] border-b border-[#D6C8A9]/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="col-span-2 pt-4">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium bg-[#F2EBDD] text-[#173D32] rounded-sm hover:bg-[#D6C8A9] transition-colors"
              >
                Let&apos;s Talk
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
