import { NAV_LINKS, PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 py-10 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
            © {year} {PROFILE.name} · {PROFILE.domain}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
            Construido con React 19, TypeScript, Vite y Tailwind CSS.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-5" aria-label="Navegación de pie de página">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-200"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
