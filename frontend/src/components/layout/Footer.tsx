
import { Code2, Mail, ArrowUp } from "lucide-react";

import { personalInfo } from "../../data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#070b14] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <a
            href="#home"
            aria-label={`${personalInfo.fullName}, volver al inicio`}
            className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10">
              <Code2
                className="text-cyan-400 transition-transform group-hover:scale-110"
                size={22}
                aria-hidden="true"
              />
            </div>

            <span className="font-bold text-white">
              {personalInfo.fullName}
            </span>
          </a>

          <p className="text-center text-sm leading-6 text-slate-500">
            © {currentYear} {personalInfo.fullName}.
            <span className="block sm:inline sm:ml-1">
              Todos los derechos reservados.
            </span>
          </p>

          <a
            href={`mailto:${personalInfo.email}`}
            className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-400 transition-colors hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
          >
            <Mail size={17} aria-hidden="true" />
            Contactar
          </a>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-slate-600">
              Diseñado y desarrollado con dedicación.
            </p>

            <a
              href="#home"
              aria-label="Volver al inicio de la página"
              className="flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-medium text-slate-500 transition-colors hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              Volver arriba
              <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
