import { useState, useCallback } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { HeroCanvas, HeroFieldMode } from './HeroCanvas';
import { useCursor } from '../context/CursorContext';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

export function HeroSection() {
  const { setCursor, resetCursor } = useCursor();
  const [fieldMode, setFieldMode] = useState<HeroFieldMode>('wavefield');
  const [paused, setPaused] = useState(false);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  const handleCoords = useCallback((next: { x: number; y: number } | null) => {
    setCoords(next);
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative border-b border-[#232730] bg-[#0B0C0E]"
    >
      <div className="kinetic-grid-container py-12 md:py-16 lg:py-20">
        {/* Asymmetric 12-column editorial split: 7 cols typography / 5 cols interactive canvas stage */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Column: Monumental Typography & Introduction */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
                <span className="text-[#D4FF32]">00 / Index</span>
                <span aria-hidden="true">·</span>
                <span>{PORTFOLIO_CONFIG.role}</span>
              </div>

              <h1
                id="hero-heading"
                className="font-display text-[44px] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#F5F5F7] sm:text-[60px] lg:text-[78px] lg:leading-[1.04] lg:tracking-[-0.04em] [text-wrap:balance]"
              >
                Surya Narayanan
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-[#E1E2E8] md:text-lg md:leading-8">
                {PORTFOLIO_CONFIG.intro}
              </p>
            </div>

            {/* CTAs & Scroll Cue */}
            <div className="mt-10 pt-8 border-t border-[#232730] flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  onMouseEnter={() => setCursor('view', 'WORK')}
                  onMouseLeave={resetCursor}
                  className="btn-kinetic-primary inline-flex items-center gap-2 px-6 py-3 whitespace-nowrap shrink-0"
                >
                  <span>Explore Selected Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#about"
                  onMouseEnter={() => setCursor('link', 'INFO')}
                  onMouseLeave={resetCursor}
                  className="btn-kinetic-ghost inline-flex items-center gap-2 px-6 py-3 whitespace-nowrap shrink-0"
                >
                  <span>Capabilities &amp; Approach</span>
                </a>
              </div>

              <a
                href="#work"
                onMouseEnter={() => setCursor('link', 'DOWN')}
                onMouseLeave={resetCursor}
                className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E] transition-colors hover:text-[#D4FF32] whitespace-nowrap shrink-0"
              >
                <span>Scroll to Projects</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Computational Canvas Viewport */}
          <div className="flex flex-col border border-[#232730] bg-[#111318] lg:col-span-5">
            {/* Persistent Viewport Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#232730] px-4 py-2.5 font-mono-tech text-[10px] tracking-[0.08em] uppercase text-[#8E929E]">
              <span>FIELD STUDY · {fieldMode === 'wavefield' ? 'WAVE' : 'LATTICE'}</span>
              <span className="tabular-nums text-[#E1E2E8]">
                {coords ? `X:${String(coords.x).padStart(4, '0')} Y:${String(coords.y).padStart(4, '0')}` : 'MOVE POINTER'}
              </span>
            </div>

            {/* Canvas Frame */}
            <div
              onMouseEnter={() => setCursor('drag', 'FIELD')}
              onMouseLeave={resetCursor}
              className="relative min-h-[280px] flex-1 bg-[#0B0C0E] lg:min-h-[380px]"
            >
              <HeroCanvas mode={fieldMode} paused={paused} onPointerCoords={handleCoords} />
            </div>

            {/* Interactive Canvas Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#232730] bg-[#111318] px-4 py-2.5">
              <div className="flex items-center gap-1" role="group" aria-label="Canvas simulation mode">
                <button
                  type="button"
                  onClick={() => setFieldMode('wavefield')}
                  onMouseEnter={() => setCursor('exec', 'WAVE')}
                  onMouseLeave={resetCursor}
                  aria-pressed={fieldMode === 'wavefield'}
                  className={`px-2.5 py-1 font-mono-tech text-[11px] tracking-[0.05em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    fieldMode === 'wavefield'
                      ? 'bg-[#D4FF32] text-[#0B0C0E] font-medium'
                      : 'border border-[#232730] text-[#8E929E] hover:border-[#D4FF32] hover:text-[#F5F5F7]'
                  }`}
                >
                  Wavefield
                </button>
                <button
                  type="button"
                  onClick={() => setFieldMode('lattice')}
                  onMouseEnter={() => setCursor('exec', 'GRID')}
                  onMouseLeave={resetCursor}
                  aria-pressed={fieldMode === 'lattice'}
                  className={`px-2.5 py-1 font-mono-tech text-[11px] tracking-[0.05em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    fieldMode === 'lattice'
                      ? 'bg-[#D4FF32] text-[#0B0C0E] font-medium'
                      : 'border border-[#232730] text-[#8E929E] hover:border-[#D4FF32] hover:text-[#F5F5F7]'
                  }`}
                >
                  Lattice
                </button>
              </div>

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                onMouseEnter={() => setCursor('exec', paused ? 'PLAY' : 'HALT')}
                onMouseLeave={resetCursor}
                aria-label={paused ? 'Resume canvas animation' : 'Pause canvas animation'}
                className="inline-flex items-center gap-1.5 border border-[#232730] px-2.5 py-1 font-mono-tech text-[11px] tracking-[0.05em] uppercase text-[#E1E2E8] transition-colors hover:border-[#D4FF32] hover:text-[#D4FF32] whitespace-nowrap shrink-0"
              >
                {paused ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Grounding Strip Below Split */}
        <div className="mt-10 grid grid-cols-1 border-t border-[#232730] pt-6 sm:grid-cols-3 gap-6">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.08em] uppercase text-[#8E929E]">
              Primary Focus
            </p>
            <p className="mt-1.5 text-sm text-[#E1E2E8]">
              Offline-first architectures &amp; resilient web systems
            </p>
          </div>
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.08em] uppercase text-[#8E929E]">
              Media &amp; Exploration
            </p>
            <p className="mt-1.5 text-sm text-[#E1E2E8]">
              Digital steganography &amp; pixel-level encoding studies
            </p>
          </div>
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.08em] uppercase text-[#8E929E]">
              Creative Direction
            </p>
            <p className="mt-1.5 text-sm text-[#E1E2E8]">
              Editorial layout systems &amp; kinetic canvas interaction
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
