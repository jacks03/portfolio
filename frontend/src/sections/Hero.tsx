
import { ArrowDown, ArrowRight, Download, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32"
    >
      <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <span className="text-sm text-cyan-300">
              Disponible para oportunidades profesionales
            </span>
          </div>

          <p className="mb-4 text-lg text-slate-400">
            Hola, soy
          </p>

          <h1 className="text-5xl font-black leading-tight tracking-tight text-white md:text-7xl">
            Kjaris
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Alfaro.
            </span>
          </h1>

          <h2 className="mt-6 text-2xl font-semibold text-slate-300 md:text-3xl">
            {personalInfo.role}
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
            {personalInfo.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              Ver proyectos
              <ArrowRight size={18} />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              <Mail size={18} />
              Contactarme
            </a>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <span className="text-sm text-slate-500">
              Cajamarca, Perú
            </span>
            <span className="h-px w-12 bg-slate-700" />
            <span className="text-sm text-slate-500">
              Software Development
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 blur-2xl" />

          <div className="relative rounded-3xl border border-cyan-400/20 bg-[#0c1422] p-7 shadow-2xl shadow-blue-950/40">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-300">
                developer.ts
              </span>
              <span className="text-xs text-cyan-400">
                TypeScript
              </span>
            </div>

            <div className="space-y-4 font-mono text-sm">
              <p className="text-purple-400">const developer = {"{"}</p>
              <p className="pl-5 text-slate-300">
                name: <span className="text-emerald-400">"Kjaris Alfaro"</span>,
              </p>
              <p className="pl-5 text-slate-300">
                role: <span className="text-emerald-400">"Full Stack"</span>,
              </p>
              <p className="pl-5 text-slate-300">
                passion: <span className="text-emerald-400">"Technology"</span>,
              </p>
              <p className="pl-5 text-slate-300">
                learning: <span className="text-emerald-400">true</span>,
              </p>
              <p className="pl-5 text-slate-300">
                coffee: <span className="text-emerald-400">"∞"</span>
              </p>
              <p className="text-purple-400">{"}"}</p>
            </div>

            <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10">
                <Download className="text-cyan-400" />
              </div>
              <div>
                <p className="font-semibold text-white">
                  Código limpio
                </p>
                <p className="text-xs text-slate-500">
                  Arquitectura y buenas prácticas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-cyan-400">
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}
