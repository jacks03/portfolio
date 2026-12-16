
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-32 sm:px-6"
    >
      {/* Fondos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        {/* Presentación */}
        <div className="min-w-0">
          <div className="mb-7 inline-flex max-w-full items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-cyan-400"
            />
            <span className="text-xs leading-relaxed text-cyan-300 sm:text-sm">
              Disponible para oportunidades profesionales
            </span>
          </div>

          <p className="mb-3 text-base text-slate-400 sm:text-lg">
            Hola, soy
          </p>

          <h1
            id="hero-title"
            className="text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            Kjaris
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Alfaro.
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold leading-snug text-slate-300 sm:text-2xl md:text-3xl">
            {personalInfo.role}
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
            {personalInfo.description}
          </p>

          {/* Acciones principales */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-offset-4"
            >
              Ver proyectos
              <ArrowRight size={18} aria-hidden="true" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition-colors hover:border-cyan-400 hover:text-cyan-400 focus-visible:outline-offset-4"
            >
              <Mail size={18} aria-hidden="true" />
              Contactarme
            </a>
          </div>

          {/* Información complementaria */}
          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-sm text-slate-500">
              Cajamarca, Perú
            </span>

            <span
              aria-hidden="true"
              className="hidden h-px w-10 bg-slate-700 sm:block"
            />

            <span className="text-sm text-slate-500">
              Software Development
            </span>
          </div>
        </div>

        {/* Tarjeta de código */}
        <div className="relative mx-auto w-full max-w-sm">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 blur-2xl"
          />

          <div className="relative rounded-3xl border border-cyan-400/20 bg-[#0c1422] p-5 shadow-2xl shadow-blue-950/40 sm:p-7">
            <div className="mb-7 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-slate-300">
                developer.ts
              </span>

              <span className="rounded-md bg-cyan-400/10 px-2 py-1 text-xs text-cyan-400">
                TypeScript
              </span>
            </div>

            <div className="space-y-4 overflow-x-auto font-mono text-xs sm:text-sm">
              <p className="text-purple-400">
                const developer = {"{"}
              </p>

              <p className="whitespace-nowrap pl-5 text-slate-300">
                name: <span className="text-emerald-400">"Kjaris Alfaro"</span>,
              </p>

              <p className="whitespace-nowrap pl-5 text-slate-300">
                role: <span className="text-emerald-400">"Full Stack"</span>,
              </p>

              <p className="whitespace-nowrap pl-5 text-slate-300">
                passion: <span className="text-emerald-400">"Technology"</span>,
              </p>

              <p className="whitespace-nowrap pl-5 text-slate-300">
                learning: <span className="text-emerald-400">true</span>,
              </p>

              <p className="whitespace-nowrap pl-5 text-slate-300">
                coffee: <span className="text-emerald-400">"∞"</span>
              </p>

              <p className="text-purple-400">{"}"}</p>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                <span
                  aria-hidden="true"
                  className="text-xl font-bold text-cyan-400"
                >
                  {"</>"}
                </span>
              </div>

              <div>
                <p className="font-semibold text-white">
                  Código limpio
                </p>

                <p className="text-xs leading-relaxed text-slate-500">
                  Arquitectura y buenas prácticas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de desplazamiento */}
      <a
        href="#about"
        aria-label="Desplazarse a la sección sobre mí"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 transition-colors hover:text-cyan-400"
      >
        <ArrowDown className="animate-bounce" size={22} aria-hidden="true" />
      </a>
    </section>
  );
}
