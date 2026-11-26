import { useState } from 'react';
import {
  CAPABILITY_CATEGORIES,
  ENGINEERING_JOURNEY,
  PORTFOLIO_CONFIG,
} from '../data/portfolio';
import { useCursor } from '../context/CursorContext';

export function AboutSection() {
  const { setCursor, resetCursor } = useCursor();
  const [activeCatId, setActiveCatId] = useState<string>(CAPABILITY_CATEGORIES[0].id);

  const activeCategory =
    CAPABILITY_CATEGORIES.find((c) => c.id === activeCatId) ?? CAPABILITY_CATEGORIES[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#232730] bg-[#0B0C0E]"
    >
      <div className="kinetic-grid-container py-16 md:py-24">
        {/* Editorial About Split */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#232730] pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
              03 / Practice &amp; Capabilities
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] md:text-5xl [text-wrap:balance]"
            >
              {PORTFOLIO_CONFIG.about.headline}
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7 lg:pl-6">
            {PORTFOLIO_CONFIG.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-2xl text-base leading-7 text-[#E1E2E8] md:text-[17px] md:leading-8"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Interactive Technical Capabilities */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-b border-[#232730] pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
              Technical Capabilities
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#8E929E]">
              Select a discipline to inspect core tooling, architecture patterns, and areas of active study.
            </p>

            {/* Category Selector */}
            <div
              role="tablist"
              aria-label="Technical capability categories"
              className="mt-6 flex flex-col border border-[#232730] bg-[#111318]"
            >
              {CAPABILITY_CATEGORIES.map((category, idx) => {
                const isSelected = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`capability-panel-${category.id}`}
                    id={`capability-tab-${category.id}`}
                    onClick={() => setActiveCatId(category.id)}
                    onMouseEnter={() => setCursor('exec', 'SPEC')}
                    onMouseLeave={resetCursor}
                    className={`flex items-center justify-between gap-3 border-b border-[#232730] last:border-b-0 px-4 py-3.5 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#181A20] text-[#D4FF32]'
                        : 'text-[#E1E2E8] hover:bg-[#181A20]/60 hover:text-[#F5F5F7]'
                    }`}
                  >
                    <span className="font-mono-tech text-xs tracking-[0.04em]">
                      0{idx + 1} · {category.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 ${
                        isSelected ? 'bg-[#D4FF32]' : 'bg-[#232730]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Capability Panel */}
          <div
            role="tabpanel"
            id={`capability-panel-${activeCategory.id}`}
            aria-labelledby={`capability-tab-${activeCategory.id}`}
            className="border border-[#232730] bg-[#111318] p-6 md:p-8 lg:col-span-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#232730] pb-5">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#D4FF32]">
                  {activeCategory.focus}
                </p>
                <h4 className="mt-1 font-display text-2xl font-semibold text-[#F5F5F7]">
                  {activeCategory.label}
                </h4>
              </div>
              <span className="font-mono-tech text-[11px] text-[#8E929E] tabular-nums">
                {activeCategory.items.length} Focus Areas
              </span>
            </div>

            <p className="mt-5 text-[15px] leading-6 text-[#E1E2E8]">
              {activeCategory.summary}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {activeCategory.items.map((item) => (
                <div
                  key={item.name}
                  className="border border-[#232730] bg-[#0B0C0E] p-4 transition-colors hover:border-[#343537]"
                >
                  <p className="font-mono-tech text-xs font-medium text-[#F5F5F7]">
                    {item.name}
                  </p>
                  <p className="mt-2 text-sm leading-5 text-[#8E929E]">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Engineering & Learning Journey Timeline */}
        <div className="mt-16">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
                Progression
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F7] md:text-3xl">
                Engineering &amp; Learning Journey
              </h3>
            </div>
            <p className="font-mono-tech text-[11px] text-[#8E929E]">
              Iterative focus from fundamentals to creative systems
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ENGINEERING_JOURNEY.map((stage) => (
              <article
                key={stage.index}
                className="flex flex-col justify-between border border-[#232730] bg-[#111318] p-6"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#232730] pb-3 font-mono-tech text-[11px] tracking-[0.06em] uppercase">
                    <span className="text-[#D4FF32]">{stage.index}</span>
                    <span className="text-[#8E929E]">{stage.phase}</span>
                  </div>
                  <h4 className="mt-5 font-display text-xl font-semibold text-[#F5F5F7]">
                    {stage.title}
                  </h4>
                  <p className="mt-3 text-sm leading-6 text-[#E1E2E8]">
                    {stage.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-[#232730] pt-3 font-mono-tech text-[11px] text-[#8E929E]">
                  {stage.tags.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
