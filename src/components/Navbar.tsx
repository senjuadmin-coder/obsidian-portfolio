import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useCursor } from '../context/CursorContext';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Archive', href: '#archive' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { setCursor, resetCursor } = useCursor();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('work');

  useEffect(() => {
    const sections = ['work', 'archive', 'about', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          return;
        }
      }
      setActiveSection('');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#232730] bg-[#0B0C0E]/90 backdrop-blur-md">
      <div className="kinetic-grid-container flex h-16 items-center justify-between gap-8">
        {/* Zone 1: Single-element Wordmark */}
        <a
          href="#top"
          onMouseEnter={() => setCursor('link', 'TOP')}
          onMouseLeave={resetCursor}
          className="font-display text-base font-bold tracking-tight text-[#F5F5F7] transition-colors hover:text-[#D4FF32] whitespace-nowrap shrink-0"
        >
          {PORTFOLIO_CONFIG.owner}
        </a>

        {/* Zone 2: Clean single-line typography navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setCursor('link', 'GOTO')}
                onMouseLeave={resetCursor}
                className={`font-mono-tech text-xs tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0 relative py-1 ${
                  isActive
                    ? 'text-[#D4FF32]'
                    : 'text-[#8E929E] hover:text-[#F5F5F7]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-px bg-[#D4FF32]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onMouseEnter={() => setCursor('exec', 'MAIL')}
            onMouseLeave={resetCursor}
            className="btn-kinetic-primary hidden md:inline-flex items-center justify-center px-4 py-2 whitespace-nowrap shrink-0"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#232730] bg-[#111318] text-[#F5F5F7] transition-colors hover:border-[#D4FF32] hover:text-[#D4FF32] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#232730] bg-[#111318] md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="kinetic-grid-container flex flex-col divide-y divide-[#232730] py-2"
          >
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3.5 font-mono-tech text-xs tracking-[0.06em] uppercase text-[#E1E2E8] hover:text-[#D4FF32]"
              >
                <span>{item.label}</span>
                <span className="text-[#8E929E]">0{idx + 1}</span>
              </a>
            ))}
            <div className="py-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-kinetic-primary flex w-full items-center justify-center px-4 py-3"
              >
                Get in Touch
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
