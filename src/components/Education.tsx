import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section
      id="formacion"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Formación"
          title="Base académica"
        />

        <article className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800/90 dark:bg-zinc-900/40">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-sky-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-sky-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {EDUCATION.institution}
                </p>
                <p className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-500">
                  {EDUCATION.location}
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit items-center rounded-md border border-sky-500/20 bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-medium text-sky-700 dark:text-sky-300">
              {EDUCATION.status}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {EDUCATION.description}
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {EDUCATION.focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-lg border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-700 dark:border-zinc-800/80 dark:bg-zinc-950/60 dark:text-zinc-300"
              >
                {area}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
