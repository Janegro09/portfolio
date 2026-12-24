import { useState } from 'react';
import { ChevronDown, ExternalLink, Github, Lock } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

type FilterValue = 'all' | ProjectCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'corporate', label: 'Sistemas Corporativos' },
  { value: 'public', label: 'Públicos & Académicos' },
];

function isPlaceholderUrl(url?: string): boolean {
  return !url || url.startsWith('TODO_');
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0]?.id ?? null);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const countByFilter = (value: FilterValue) =>
    value === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((project) => project.category === value).length;

  return (
    <section
      id="proyectos"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            index="03"
            eyebrow="Proyectos & Experiencia"
            title="Casos de estudio y desarrollos"
            description="Separación clara entre sistemas corporativos —descritos por arquitectura y stack, sin datos internos— y proyectos públicos o académicos."
          />
        </div>

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar proyectos por categoría"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.value)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`font-mono text-[11px] ${
                    isActive
                      ? 'text-zinc-300 dark:text-zinc-600'
                      : 'text-zinc-400 dark:text-zinc-500'
                  }`}
                >
                  {countByFilter(filter.value)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredProjects.map((project) => {
            const isExpanded = expandedId === project.id;
            const hasRealLiveUrl = !isPlaceholderUrl(project.liveUrl);
            const hasRealRepoUrl = !isPlaceholderUrl(project.repoUrl);

            return (
              <article
                key={project.id}
                className="rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium ${
                      project.category === 'corporate'
                        ? 'bg-sky-500/10 text-sky-700 dark:text-sky-300'
                        : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {project.categoryLabel}
                  </span>

                  {project.confidential && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                      <Lock className="h-3 w-3" />
                      <span>Repositorio interno · Sin datos sensibles</span>
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-900 sm:text-xl dark:text-zinc-100">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {project.context}
                  </p>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-400">
                  {project.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-zinc-200/90 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/70">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:text-sky-600 dark:text-zinc-300 dark:hover:text-sky-400"
                  >
                    <span>
                      {isExpanded ? 'Ocultar enfoque técnico' : 'Ver enfoque técnico'}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {project.category === 'public' && (
                    <div className="flex flex-wrap items-center gap-3">
                      {hasRealLiveUrl && project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-sky-600 transition-colors hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
                        >
                          <span>Sitio en vivo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {hasRealRepoUrl && project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Código</span>
                        </a>
                      ) : project.repoUrl ? (
                        <span
                          title="Reemplazar placeholder en src/data/portfolio.ts"
                          className="inline-flex items-center gap-1.5 rounded border border-dashed border-zinc-300 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-700 dark:text-zinc-500"
                        >
                          <Github className="h-3 w-3" />
                          <span>{project.repoUrl}</span>
                        </span>
                      ) : null}
                    </div>
                  )}
                </div>

                {isExpanded && (
                  <div className="mt-4 rounded-lg border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-zinc-800/80 dark:bg-zinc-950/60">
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                      Decisiones y arquitectura
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                      {project.architectureHighlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
