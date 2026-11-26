import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { useCursor } from '../context/CursorContext';

export function Footer() {
  const { setCursor, resetCursor } = useCursor();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0C0E] py-10">
      <div className="kinetic-grid-container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-display text-sm font-bold text-[#F5F5F7]">
            {PORTFOLIO_CONFIG.owner}
          </span>
          <span aria-hidden="true" className="text-[#232730]">
            /
          </span>
          <span className="font-mono-tech text-[11px] text-[#8E929E]">
            &copy; {year}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#work"
            onMouseEnter={() => setCursor('link', 'WORK')}
            onMouseLeave={resetCursor}
            className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E] transition-colors hover:text-[#D4FF32]"
          >
            Work
          </a>
          <a
            href="#archive"
            onMouseEnter={() => setCursor('link', 'INDEX')}
            onMouseLeave={resetCursor}
            className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E] transition-colors hover:text-[#D4FF32]"
          >
            Archive
          </a>
          <a
            href="#about"
            onMouseEnter={() => setCursor('link', 'ABOUT')}
            onMouseLeave={resetCursor}
            className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E] transition-colors hover:text-[#D4FF32]"
          >
            About
          </a>
          <a
            href="#top"
            onMouseEnter={() => setCursor('link', 'TOP')}
            onMouseLeave={resetCursor}
            className="inline-flex items-center gap-1.5 border border-[#232730] px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#E1E2E8] transition-colors hover:border-[#D4FF32] hover:text-[#D4FF32]"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
