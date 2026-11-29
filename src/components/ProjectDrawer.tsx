import { useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectVisualCanvas } from './ProjectVisualCanvas';
import { useCursor } from '../context/CursorContext';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

/** All focusable elements that should be trapped inside the drawer */
const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function ProjectDrawer({
  project,
  allProjects,
  onClose,
  onSelectProject,
}: ProjectDrawerProps) {
  const { setCursor, resetCursor } = useCursor();
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  // Track the element that opened the drawer so we can restore focus on close
  const openerRef = useRef<Element | null>(null);
  // Track whether this is the first time the drawer opens (vs a project switch)
  const isFirstOpenRef = useRef(true);

  const currentIndex = project
    ? allProjects.findIndex((item) => item.id === project.id)
    : -1;
  const prevProject =
    currentIndex >= 0
      ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIndex >= 0
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  // Capture the opener element when the drawer first opens
  useEffect(() => {
    if (project) {
      if (isFirstOpenRef.current) {
        openerRef.current = document.activeElement;
        isFirstOpenRef.current = false;
      }
    } else {
      isFirstOpenRef.current = true;
    }
  }, [project]);

  // Restore focus to the opener when the drawer closes
  useEffect(() => {
    if (!project && openerRef.current instanceof HTMLElement) {
      openerRef.current.focus();
      openerRef.current = null;
    }
  }, [project]);

  // Focus trap, scroll lock, and keyboard navigation
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      // Arrow keys for project navigation — only without modifier keys
      if (!e.altKey && !e.metaKey && !e.ctrlKey) {
        if (e.key === 'ArrowLeft' && prevProject) {
          e.preventDefault();
          onSelectProject(prevProject);
          return;
        }
        if (e.key === 'ArrowRight' && nextProject) {
          e.preventDefault();
          onSelectProject(nextProject);
          return;
        }
      }

      // Focus trap: Tab / Shift+Tab stays inside the drawer
      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
        ).filter((el) => !el.closest('[aria-hidden="true"]'));

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    },
    [onClose, onSelectProject, prevProject, nextProject]
  );

  useEffect(() => {
    if (!project) return;

    // Lock background scroll — use padding to compensate for scrollbar removal
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbarWidth}px`;

    // Focus the close button only on initial open, not on project switches
    const timer = window.setTimeout(() => {
      if (isFirstOpenRef.current === false && closeButtonRef.current) {
        // isFirstOpenRef is false after first open — only focus if
        // the active element is outside the drawer
        if (!drawerRef.current?.contains(document.activeElement)) {
          closeButtonRef.current.focus();
        }
      }
    }, 50);

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, handleKeyDown]);

  // Focus close button on first open only
  useEffect(() => {
    if (project && closeButtonRef.current && drawerRef.current) {
      if (!drawerRef.current.contains(document.activeElement)) {
        const timer = window.setTimeout(() => {
          closeButtonRef.current?.focus();
        }, 50);
        return () => window.clearTimeout(timer);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.id]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0C0E]/80 backdrop-blur-md"
          />

          {/* Layer-2 Floated Console Drawer */}
          <motion.aside
            ref={drawerRef}
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-[#232730] bg-[#181A20] text-[#F5F5F7]"
          >
            {/* Sticky Drawer Top Console Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#232730] bg-[#111318] px-5 py-4 md:px-8">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
                <span className="text-[#D4FF32]">{project.index}</span>
                <span aria-hidden="true">/</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline">{project.statusLabel}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                onMouseEnter={() => setCursor('exec', 'ESC')}
                onMouseLeave={resetCursor}
                aria-label="Close project details"
                className="inline-flex items-center gap-2 border border-[#232730] px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#F5F5F7] transition-colors hover:border-[#D4FF32] hover:text-[#D4FF32]"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Case Study Content */}
            <div className="flex-1 overflow-y-auto px-5 py-8 md:px-8">
              <h2
                id="drawer-project-title"
                className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] md:text-5xl"
              >
                {project.title}
              </h2>
              <p className="mt-2 font-mono-tech text-xs tracking-[0.05em] text-[#D4FF32]">
                {project.subtitle}
              </p>

              {/* Interactive Procedural Visual Viewport */}
              <div className="mt-7 border border-[#232730] bg-[#0B0C0E]">
                <div className="flex items-center justify-between border-b border-[#232730] px-4 py-2 font-mono-tech text-[10px] tracking-[0.08em] uppercase text-[#8E929E]">
                  <span>{project.viewportLabel}</span>
                  <span>INTERACTIVE PREVIEW</span>
                </div>
                <div
                  onMouseEnter={() => setCursor('drag', 'EXPLORE')}
                  onMouseLeave={resetCursor}
                  className="aspect-[16/10] w-full"
                >
                  {/* key forces canvas to remount on project switch, clearing stale state */}
                  <ProjectVisualCanvas
                    key={project.id}
                    kind={project.visualKind}
                    previewImage={project.previewImage}
                    title={project.title}
                  />
                </div>
              </div>

              {/* Overview & Context */}
              <div className="mt-8 grid grid-cols-1 gap-8 border-b border-[#232730] pb-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h3 className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
                    Overview
                  </h3>
                  <p className="mt-3 text-[15px] leading-7 text-[#E1E2E8]">
                    {project.summary}
                  </p>
                  <p className="mt-4 text-[15px] leading-7 text-[#8E929E]">
                    {project.problemContext}
                  </p>
                </div>

                <div className="md:col-span-5 space-y-6">
                  <div>
                    <h3 className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
                      Stack &amp; Focus
                    </h3>
                    <ul className="mt-3 space-y-1.5 font-mono-tech text-xs text-[#E1E2E8]">
                      {project.stack.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1 w-1 bg-[#D4FF32]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
                      Deliverables
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-sm text-[#E1E2E8]">
                      {project.deliverables.map((del) => (
                        <li key={del}>{del}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Architecture Notes */}
              <div className="mt-8 border-b border-[#232730] pb-8">
                <h3 className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
                  Architecture &amp; Design Notes
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.architectureNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-4 border border-[#232730] bg-[#111318] p-4"
                    >
                      <span className="font-mono-tech text-xs text-[#D4FF32] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="text-sm leading-6 text-[#E1E2E8]">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* External Links */}
              <div className="mt-8">
                <h3 className="font-mono-tech text-[11px] tracking-[0.06em] uppercase text-[#8E929E]">
                  Project Resources
                </h3>
                {project.links?.liveDemo || project.links?.repository ? (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {project.links.liveDemo && (
                      <a
                        href={project.links.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-kinetic-primary inline-flex items-center gap-2 px-5 py-2.5"
                      >
                        <span>Open Live Build</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.links.repository && (
                      <a
                        href={project.links.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-kinetic-ghost inline-flex items-center gap-2 px-5 py-2.5"
                      >
                        <span>View Repository</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="mt-3 border border-[#232730] bg-[#111318] px-4 py-3 font-mono-tech text-xs text-[#8E929E]">
                    Repository and live demo links will be available when this project is published.
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Prev/Next Navigation */}
            <div className="flex items-center justify-between border-t border-[#232730] bg-[#111318] px-5 py-4 md:px-8">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  onMouseEnter={() => setCursor('link', 'PREV')}
                  onMouseLeave={resetCursor}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase text-[#E1E2E8] transition-colors hover:text-[#D4FF32]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="truncate max-w-[140px] sm:max-w-none">
                    {prevProject.index} · {prevProject.title}
                  </span>
                </button>
              ) : (
                <span />
              )}

              {nextProject ? (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  onMouseEnter={() => setCursor('link', 'NEXT')}
                  onMouseLeave={resetCursor}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase text-[#E1E2E8] transition-colors hover:text-[#D4FF32]"
                >
                  <span className="truncate max-w-[140px] sm:max-w-none">
                    {nextProject.index} · {nextProject.title}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <span />
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
