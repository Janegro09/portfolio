import { PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section
      id="sobre-mi"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="Sobre mí"
          title="Ingeniería pragmática sobre sistemas reales"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 text-sm leading-7 text-zinc-600 sm:text-base sm:leading-7 lg:col-span-7 dark:text-zinc-400">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 dark:border-zinc-800/90 dark:bg-zinc-900/40">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Resumen técnico
              </h3>
              <dl className="mt-5 divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
                {PROFILE.highlights.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-500">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-200">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
