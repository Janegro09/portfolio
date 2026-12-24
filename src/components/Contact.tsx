import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const isEmailPlaceholder = PROFILE.links.email.startsWith('TODO_');

  const handleCopyEmail = async () => {
    if (isEmailPlaceholder) return;
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  };

  return (
    <section
      id="contacto"
      className="border-t border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contacto"
          title="Conversemos"
          description="Disponible para intercambiar sobre arquitectura frontend/backend, modernización de sistemas legacy o nuevos desafíos técnicos."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/90 dark:bg-zinc-900/40">
            <div className="flex items-center gap-2.5 text-zinc-900 dark:text-zinc-100">
              <Mail className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span className="text-sm font-semibold">Email directo</span>
            </div>

            <div className="mt-4">
              {isEmailPlaceholder ? (
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {PROFILE.links.email}
                </p>
              ) : (
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="font-mono text-xs text-zinc-700 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-sky-600 dark:text-zinc-300 dark:decoration-zinc-700 dark:hover:text-sky-400"
                >
                  {PROFILE.links.email}
                </a>
              )}
            </div>

            <div className="mt-4">
              {isEmailPlaceholder ? (
                <span className="inline-block rounded border border-dashed border-zinc-300 px-2 py-1 font-mono text-[11px] text-zinc-500 dark:border-zinc-700 dark:text-zinc-500">
                  Configurar en src/data/portfolio.ts
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar email</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-zinc-900 dark:text-zinc-100">
                <Linkedin className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span className="text-sm font-semibold">LinkedIn</span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-700 dark:group-hover:text-zinc-200" />
            </div>

            <p className="mt-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              /in/javier-sosa-16086b174
            </p>
            <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
              Experiencia profesional y red de contacto.
            </p>
          </a>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-zinc-900 dark:text-zinc-100">
                <Github className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span className="text-sm font-semibold">GitHub</span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-700 dark:group-hover:text-zinc-200" />
            </div>

            <p className="mt-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              github.com/janegro09
            </p>
            <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">
              Repositorios públicos, prácticas y proyectos académicos.
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
