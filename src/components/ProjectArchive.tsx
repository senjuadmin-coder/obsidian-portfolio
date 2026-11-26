import { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { ProjectCategory, ProjectItem } from '../data/projects';
import { ProjectVisualCanvas } from './ProjectVisualCanvas';
import { useCursor } from '../context/CursorContext';

interface ProjectArchiveProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ('All' | ProjectCategory)[] = ['All', 'Systems', 'Security', 'Creative'];

export function ProjectArchive({ projects, onSelectProject }: ProjectArchiveProps) {
  const { setCursor, resetCursor } = useCursor();
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [previewPos, setPreviewPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [canHoverPreview, setCanHoverPreview] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHoverPreview(mq.matches && !prefersReducedMotion);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [prefersReducedMotion]);

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const handleRowMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!canHoverPreview) return;
    const offsetX = 24;
    const offsetY = -110;
    const clampedX = Math.min(window.innerWidth - 300, e.clientX + offsetX);
    const clampedY = Math.max(80, Math.min(window.innerHeight - 230, e.clientY + offsetY));
    setPreviewPos({ x: clampedX, y: clampedY });
  };

  return (
    <section
      id="archive"
      aria-labelledby="archive-heading"
      className="relative border-b border-[#232730] bg-[#0B0C0E]"
    >
      <div className="kinetic-grid-container py-16 md:py-24">
        {/* Header & Interactive Category Filter */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
              02 / Project Index
            </p>
            <h2
              id="archive-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] md:text-4xl [text-wrap:balance]"
            >
              Index &amp; Archive
            </h2>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 border border-[#232730] bg-[#111318] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  onMouseEnter={() => setCursor('exec', 'FILT')}
                  onMouseLeave={resetCursor}
                  aria-pressed={active}
                  className={`px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.05em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#D4FF32] text-[#0B0C0E] font-medium'
                      : 'text-[#8E929E] hover:text-[#F5F5F7]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Data List Rows */}
        <div className="border-b border-[#232730]">
          {filtered.length === 0 ? (
            <div className="border-t border-[#232730] py-12 text-center font-mono-tech text-xs text-[#8E929E]">
              No projects matched this filter.
            </div>
          ) : (
            filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  setHoveredProject(null);
                  onSelectProject(project);
                }}
                onMouseEnter={(e) => {
                  setCursor('view', 'VIEW');
                  if (canHoverPreview) {
                    setHoveredProject(project);
                    handleRowMove(e);
                  }
                }}
                onMouseMove={handleRowMove}
                onMouseLeave={() => {
                  resetCursor();
                  setHoveredProject(null);
                }}
                className="group flex w-full flex-col gap-4 border-t border-[#232730] px-4 py-7 text-left transition-colors hover:bg-[#111318] md:flex-row md:items-center md:justify-between md:px-6"
              >
                {/* Left: Monospace Index Counter + Headline Title */}
                <div className="flex items-baseline gap-5 md:gap-8">
                  <span className="font-mono-tech text-xs tracking-[0.06em] text-[#8E929E] tabular-nums group-hover:text-[#D4FF32]">
                    {project.index}
                  </span>
                  <div className="transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                    <span className="block font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F7] md:text-[32px]">
                      {project.title}
                    </span>
                    <span className="mt-1 block text-sm text-[#8E929E]">
                      {project.subtitle}
                    </span>
                  </div>
                </div>

                {/* Right: Deliverables / Stack & Action Cue */}
                <div className="flex flex-wrap items-center justify-between gap-4 pl-9 md:justify-end md:pl-0">
                  <span className="font-mono-tech text-[11px] tracking-[0.04em] text-[#8E929E]">
                    {project.stack.slice(0, 3).join(' · ')}
                  </span>
                  <span className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#E1E2E8] inline-flex items-center gap-1.5 group-hover:text-[#D4FF32] whitespace-nowrap shrink-0">
                    <span>{project.category}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Floating Cursor-Anchored Thumbnail Preview (Desktop Fine Pointer Only) */}
      {canHoverPreview && hoveredProject && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${previewPos.x}px, ${previewPos.y}px, 0)`,
          }}
          className="pointer-events-none fixed top-0 left-0 z-30 w-[264px] border border-[#232730] bg-[#181A20]/95 shadow-[0_0_24px_-4px_rgba(212,255,50,0.18)] backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-[#232730] px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.06em] uppercase text-[#8E929E]">
            <span className="text-[#D4FF32]">{hoveredProject.index}</span>
            <span>{hoveredProject.aspectRatio}</span>
          </div>
          <div className="aspect-[16/10] w-full bg-[#0B0C0E]">
            <ProjectVisualCanvas
              kind={hoveredProject.visualKind}
              previewImage={hoveredProject.previewImage}
              title={hoveredProject.title}
              interactive={false}
            />
          </div>
        </div>
      )}
    </section>
  );
}
