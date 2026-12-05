import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onEnrolClick: () => void;
}

const DESKTOP_LINKS = [
  { label: 'Learn German', href: '#learn-german' },
  { label: 'Courses', href: '#courses' },
  { label: 'Experience', href: '#classroom' },
  { label: 'Stories', href: '#stories' },
  { label: 'FAQ', href: '#faq' },
];

const MOBILE_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Learn German', href: '#learn-german' },
  { label: 'Courses', href: '#courses' },
  { label: 'Learning Experience', href: '#classroom' },
  { label: 'About Us', href: '#why-prizma' },
  { label: 'Student Stories', href: '#stories' },
  { label: 'Contact', href: '#enquire' },
];

export function Header({ onEnrolClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileAction = () => {
    setMobileOpen(false);
    onEnrolClick();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#003049]/95 backdrop-blur-md border-b border-[#FDF0D5]/12 shadow-sm'
          : 'bg-[#003049]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        <a
          href="#top"
          aria-label="Prizma Academy Home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-[#669BBC]"
        >
          <BrandMark variant="header" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#FDF0D5]/85"
        >
          {DESKTOP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#FDF0D5] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#C1121F] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onEnrolClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide text-[#FDF0D5] bg-[#C1121F] hover:bg-[#780000] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            ENROL NOW
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#FDF0D5] hover:bg-[#FDF0D5]/10 rounded-sm transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#002133] border-t border-[#FDF0D5]/12 px-4 sm:px-6 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#FDF0D5]/10">
            {MOBILE_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#FDF0D5]/90 hover:text-[#FDF0D5] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-5">
            <button
              type="button"
              onClick={handleMobileAction}
              className="w-full py-3.5 px-6 text-sm font-semibold tracking-wide text-[#FDF0D5] bg-[#C1121F] hover:bg-[#780000] rounded-sm transition-colors cursor-pointer"
            >
              ENROL NOW
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
