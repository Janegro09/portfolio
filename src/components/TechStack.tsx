import { CloudCog, Database, GitBranch, Layout } from 'lucide-react';
import type { ComponentType } from 'react';
import { TECH_STACK } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  frontend: Layout,
  'backend-db': Database,
  'integrations-infra': CloudCog,
  'migration-legacy': GitBranch,
};

export function TechStack() {
  return (
    <section
      id="stack"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Stack Tecnológico"
          title="Herramientas y tecnologías de producción"
          description="Tecnologías que utilizo para desarrollar aplicaciones nuevas, conectar servicios corporativos y modernizar código legacy."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {TECH_STACK.map((group) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Layout;

            return (
              <article
                key={group.id}
                className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-sky-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-sky-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
