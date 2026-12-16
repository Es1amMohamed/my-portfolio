import { useState } from 'react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';

interface ProjectsPageProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
}

type ProjectFilter = 'all' | ProjectCategory;

const PROJECT_FILTERS: { value: ProjectFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'apis', label: 'APIs & Backend' },
  { value: 'architecture', label: 'System Architecture' },
  { value: 'integrations', label: 'Integrations' },
];

export function ProjectsPage({ onOpenCaseStudy }: ProjectsPageProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

  return (
    <main className="flex-1">
      {/* Page Header & Filter Bar */}
      <section className="border-b border-dark-outline-variant bg-dark-surface-container-low">
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl py-section-sm flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              Projects &amp; Architecture Case Studies
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant text-pretty">
              Deep dives into distributed backend services, high-throughput APIs, and infrastructure
              tooling built for reliability at scale.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map((item) => {
              const isActive = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  className={`px-3.5 py-1.5 md:px-4 md:py-2 rounded-full font-label text-label-sm md:text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                    isActive
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Projects Grid */}
      <section className="py-section-sm lg:py-section-lg bg-dark-surface">
        <div className="max-w-[1200px] mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-gutter-lg items-stretch">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="h-full bg-dark-surface-container border border-dark-outline-variant rounded-xl p-5 md:p-6 flex flex-col justify-between gap-4 md:gap-6 hover:border-dark-outline transition-colors duration-state-change ease-state-change shadow-sm"
            >
              <header className="flex flex-col gap-2 md:gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-dark-primary">
                    {project.categoryLabel}
                  </span>
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                    {project.metricSummary}
                  </span>
                </div>
                <h2 className="font-headline text-title-lg text-dark-on-surface">{project.title}</h2>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  <strong className="font-semibold text-dark-on-surface">Problem:</strong>{' '}
                  {project.problem}
                </p>
              </header>

              <div className="flex flex-col gap-4">
                <p className="font-body text-body-md text-dark-on-surface text-pretty">
                  <strong className="font-semibold">Architecture:</strong> {project.architecture}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-dark-surface-container-low border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <footer className="pt-3 md:pt-4 border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-3 md:gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
rel="noopener noreferrer"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
                  >
                    <span>GitHub</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
rel="noopener noreferrer"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
                    >
                      <span>Live Demo</span>
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        deployed_code
                      </span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-primary hover:underline"
                >
                  <span>View Case Study</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
