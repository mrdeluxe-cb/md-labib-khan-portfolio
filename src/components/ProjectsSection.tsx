import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, Shield, X } from 'lucide-react';
import { ProjectCategory, ProjectItem, PROJECTS_DATA } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { SectionHeader } from './SectionHeader';

interface ProjectsSectionProps {
  onModalStateChange: (open: boolean) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Reconnaissance',
  'Web Security',
  'Reverse Engineering',
  'Red Teaming',
];

export function ProjectsSection({ onModalStateChange }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered = filterProjects(PROJECTS_DATA, selectedCategory, searchQuery);

  useEffect(() => {
    onModalStateChange(activeProject !== null);
  }, [activeProject, onModalStateChange]);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <SectionHeader
        identifier="[05] // PROJECT ARCHIVE"
        title="Security Research & Offensive Tooling"
        description="Practical utilities, attack-surface analyzers, and reproducible red-team labs."
      />

      {/* Filter & Search Toolbar */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#DC0000]/25 bg-[#FAF6F6]/85 p-1.5 dark:bg-[#100307]/90"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-3 py-2 font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF3B3B] ${
                  active
                    ? 'bg-[#DC0000] text-[#F5F5F5] shadow-[0_0_16px_rgba(220,0,0,0.35)]'
                    : 'text-[#523B40] hover:text-[#140508] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#523B40] dark:text-[#A1A1AA]" />
          <input
            id="project-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by tool or stack..."
            className="h-11 w-full rounded-xl border border-[#DC0000]/30 bg-[#FAF6F6]/90 pl-10 pr-3.5 font-mono text-xs text-[#140508] placeholder:text-[#523B40]/70 focus:border-[#FF3B3B] focus:outline-none dark:bg-[#100307]/90 dark:text-[#F5F5F5] dark:placeholder:text-[#A1A1AA]/70"
          />
        </div>
      </div>

      {/* Results Count */}
      <div
        data-testid="project-count"
        className="mb-5 font-mono text-xs text-[#523B40] dark:text-[#A1A1AA] tabular-nums"
      >
        Showing {filtered.length} of {PROJECTS_DATA.length} research modules
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#DC0000]/30 bg-[#FAF6F6]/90 p-10 text-center dark:bg-[#100307]/90">
          <p className="font-display text-lg font-semibold text-[#140508] dark:text-[#F5F5F5]">
            No matching projects found
          </p>
          <p className="mt-2 text-sm text-[#523B40] dark:text-[#A1A1AA]">
            Clear your search filter or switch back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-4 inline-flex h-10 items-center rounded-xl bg-[#DC0000] px-4 font-mono text-xs font-semibold text-[#F5F5F5]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              data-testid={`project-card-${project.id}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DC0000]/25 bg-[#FAF6F6]/95 transition-all duration-300 hover:border-[#FF3B3B]/75 hover:shadow-[0_0_28px_rgba(220,0,0,0.22)] dark:bg-[#100307]/90"
            >
              <div>
                {/* Media Frame with Guaranteed Fallback */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#DC0000]/25 bg-[#080204]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(220,0,0,0.28),#080204_75%)] p-6 text-center">
                      <Shield className="h-10 w-10 text-[#FF3B3B]/80" />
                      <span className="mt-3 font-mono text-xs tracking-[0.2em] text-[#F5F5F5]/80">
                        ISOLATED LAB ARCHITECTURE
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080204]/70 via-transparent to-transparent"
                  />
                </div>

                <div className="p-6">
                  {/* Unboxed Typographic Metadata */}
                  <div className="flex items-center gap-2 font-mono text-xs text-[#DC0000] dark:text-[#FF3B3B]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-[#523B40] dark:text-[#A1A1AA]">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#140508] dark:text-[#F5F5F5]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#3A2226] dark:text-[#A1A1AA]">
                    {project.summary}
                  </p>

                  <div className="mt-4 font-mono text-xs text-[#523B40] dark:text-[#A1A1AA]">
                    {project.stack.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[#DC0000]/20 px-6 py-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex h-10 items-center gap-1.5 font-mono text-xs font-semibold tracking-wide text-[#DC0000] dark:text-[#FF3B3B] hover:underline focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
                >
                  <span>Inspect Brief</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} on GitHub`}
                  className="inline-flex h-10 items-center gap-1.5 font-mono text-xs text-[#523B40] hover:text-[#140508] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
                >
                  <span>Source</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Accessible Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080204]/85 p-4 backdrop-blur-sm"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#FF3B3B]/60 bg-[#FAF6F6] p-6 sm:p-8 text-[#140508] shadow-[0_0_60px_rgba(220,0,0,0.4)] dark:bg-[#100307] dark:text-[#F5F5F5]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-[#DC0000] dark:text-[#FF3B3B]">
                  {activeProject.category} · {activeProject.year}
                </p>
                <h3
                  id="modal-project-title"
                  className="mt-2 font-display text-2xl font-bold"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project detail modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DC0000]/40 text-[#523B40] hover:border-[#FF3B3B] hover:text-[#140508] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-[#FF3B3B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#3A2226] dark:text-[#F5F5F5]/90">
              {activeProject.summary}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold tracking-[0.18em] text-[#DC0000] dark:text-[#FF3B3B]">
                TECHNICAL HIGHLIGHTS
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#3A2226] dark:text-[#A1A1AA]">
                {activeProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-[#DC0000] dark:text-[#FF3B3B]">01.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-[#DC0000]/25 bg-[#F2E8EA]/70 p-4 dark:bg-[#080204]/80">
              <div className="font-mono text-[11px] tracking-[0.16em] text-[#DC0000] dark:text-[#FF3B3B]">
                AUTHORIZED ETHICS &amp; SCOPE
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#523B40] dark:text-[#A1A1AA]">
                {activeProject.ethicsScope}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#DC0000]/20 pt-5">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="inline-flex h-10 items-center rounded-xl border border-[#DC0000]/35 px-4 font-mono text-xs font-medium hover:bg-[#DC0000]/10"
              >
                Close
              </button>
              <a
                href={activeProject.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#DC0000] px-4 font-mono text-xs font-semibold text-[#F5F5F5] hover:bg-[#FF2020]"
              >
                <span>Open Repository</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
