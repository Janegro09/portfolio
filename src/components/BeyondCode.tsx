import { Camera, Compass, Mountain } from 'lucide-react';
import type { ComponentType } from 'react';
import { INTERESTS, type InterestItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const INTEREST_ICONS: Record<
  InterestItem['id'],
  ComponentType<{ className?: string }>
> = {
  trail: Mountain,
  photo: Camera,
  travel: Compass,
};

export function BeyondCode() {
  return (
    <section
      id="fuera-del-codigo"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Fuera del código"
          title="Constancia también lejos del teclado"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {INTERESTS.map((interest) => {
            const Icon = INTEREST_ICONS[interest.id];
            return (
              <article
                key={interest.id}
                className="rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-500">
                    {interest.tag}
                  </span>
                </div>

                <h3 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {interest.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {interest.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
