import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectVisualCanvas } from './ProjectVisualCanvas';
import { useCursor } from '../context/CursorContext';

interface FeaturedProjectsProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedProjects({ projects, onSelectProject }: FeaturedProjectsProps) {
  const { setCursor, resetCursor } = useCursor();
  const featured = projects.filter((p) => p.featured);
  const leadProject = featured[0];
  const secondaryProjects = featured.slice(1);

  return (
    <section
      id="work"
      aria-labelledby="featured-work-heading"
      className="border-b border-[#232730] bg-[#0B0C0E]"
    >
      <div className="kinetic-grid-container py-16 md:py-24">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-4 border-b border-[#232730] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
              01 / Selected Works
            </p>
            <h2
              id="featured-work-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] md:text-5xl [text-wrap:balance]"
            >
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#8E929E]">
            A focused selection across resilient offline systems, applied media security, and editorial visual direction.
          </p>
        </div>

        {/* Lead Monolithic Project (Asymmetrical 12-col split) */}
        {leadProject && (
          <article className="mb-8 border border-[#232730] bg-[#111318] transition-colors hover:border-[#343537]">
            {/* Persistent Frame Telemetry Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#232730] px-5 py-3 font-mono-tech text-[10px] tracking-[0.08em] uppercase text-[#8E929E]">
              <div className="flex items-center gap-3">
                <span className="text-[#D4FF32]">{leadProject.index}</span>
                <span aria-hidden="true">/</span>
                <span>{leadProject.viewportLabel}</span>
              </div>
              <span>{leadProject.category} · {leadProject.statusLabel}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
              {/* Visual Frame — clicking it opens the case study */}
              <button
                type="button"
                onClick={() => onSelectProject(leadProject)}
                onMouseEnter={() => setCursor('view', 'VIEW')}
                onMouseLeave={resetCursor}
                aria-label={`Open ${leadProject.title} case study`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#232730] bg-[#0B0C0E] lg:col-span-7 lg:border-r lg:border-b-0 cursor-pointer"
              >
                <ProjectVisualCanvas
                  kind={leadProject.visualKind}
                  previewImage={leadProject.previewImage}
                  title={leadProject.title}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#0B0C0E]/15"
                />
              </button>

              {/* Narrative & Specifications */}
              <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-5">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F5F5F7] md:text-3xl">
                    {leadProject.title}
                  </h3>
                  <p className="mt-2 font-mono-tech text-xs tracking-[0.04em] text-[#D4FF32]">
                    {leadProject.subtitle}
                  </p>
                  <p className="mt-5 text-[15px] leading-6 text-[#E1E2E8]">
                    {leadProject.summary}
                  </p>

                  {/* Unboxed Stack Metadata */}
                  <div className="mt-6 border-t border-[#232730] pt-4">
                    <p className="font-mono-tech text-[10px] tracking-[0.08em] uppercase text-[#8E929E]">
                      Architecture &amp; Stack
                    </p>
                    <p className="mt-2 font-mono-tech text-xs leading-6 text-[#E1E2E8]">
                      {leadProject.stack.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#232730] pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(leadProject)}
                    onMouseEnter={() => setCursor('view', 'OPEN')}
                    onMouseLeave={resetCursor}
                    className="btn-kinetic-primary inline-flex items-center gap-2 px-5 py-2.5 whitespace-nowrap shrink-0"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono-tech text-[11px] text-[#8E929E] tabular-nums">
                    [{leadProject.index}/{String(projects.length).padStart(2, '0')}]
                  </span>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Monolithic Cards (2-column asymmetric tension) */}
        {secondaryProjects.length > 0 && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {secondaryProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col border border-[#232730] bg-[#111318] transition-colors hover:border-[#343537]"
              >
                {/* Telemetry Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#232730] px-5 py-3 font-mono-tech text-[10px] tracking-[0.08em] uppercase text-[#8E929E]">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[#D4FF32]">{project.index}</span>
                    <span aria-hidden="true">/</span>
                    <span>{project.viewportLabel}</span>
                  </div>
                  <span>{project.category}</span>
                </div>

                {/* 4:3 Visual Frame — clicking it opens the case study */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  onMouseEnter={() => setCursor('view', 'VIEW')}
                  onMouseLeave={resetCursor}
                  aria-label={`Open ${project.title} case study`}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#232730] bg-[#0B0C0E] cursor-pointer"
                >
                  <ProjectVisualCanvas
                    kind={project.visualKind}
                    previewImage={project.previewImage}
                    title={project.title}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#0B0C0E]/15"
                  />
                </button>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 font-mono-tech text-xs tracking-[0.04em] text-[#D4FF32]">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-[15px] leading-6 text-[#E1E2E8]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    <p className="border-t border-[#232730] pt-4 font-mono-tech text-[11px] text-[#8E929E]">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        onMouseEnter={() => setCursor('view', 'OPEN')}
                        onMouseLeave={resetCursor}
                        className="btn-kinetic-ghost inline-flex items-center gap-2 px-4 py-2 whitespace-nowrap shrink-0"
                      >
                        <span>Inspect Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="font-mono-tech text-[11px] text-[#8E929E] tabular-nums">
                        {project.statusLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
