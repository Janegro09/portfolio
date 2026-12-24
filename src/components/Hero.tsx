import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const CORE_PILLS = [
  'React 19',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'TanStack Query',
  'Node.js',
  'MongoDB · MySQL',
];

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div
        className="hero-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/8"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-24">
        <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1.5 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
          <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
          <span>{PROFILE.location}</span>
          <span className="text-zinc-300 dark:text-zinc-700">·</span>
          <span className="font-mono text-zinc-700 dark:text-zinc-300">
            {PROFILE.company}
          </span>
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-zinc-50">
          {PROFILE.name}
        </h1>

        <p className="mt-3 font-mono text-base font-medium text-sky-600 sm:text-lg dark:text-sky-400">
          {PROFILE.role}
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          {PROFILE.heroTagline}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <span>Ver proyectos</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
          >
            <Mail className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
            <span>Contactarme</span>
          </a>
        </div>

        <div className="mt-12 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-xs text-zinc-500 dark:text-zinc-500">
              Stack principal:
            </span>
            {CORE_PILLS.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
