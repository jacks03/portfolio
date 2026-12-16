
import {
  GraduationCap,
  MapPin,
  BriefcaseBusiness,
} from "lucide-react";

import SectionTitle from "../components/ui/SectionTitle";
import { education, personalInfo } from "../data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-container"
    >
      <SectionTitle
        eyebrow="Conóceme"
        title="Sobre mí"
        id="skills-heading"
        description="Mi formación, experiencia y pasión por construir soluciones tecnológicas."
      />

      <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Perfil profesional */}
        <article className="flex flex-col rounded-2xl border border-white/10 bg-[#0c1422] p-6 transition-colors hover:border-cyan-400/30 sm:p-8">
          <div className="mb-6">
            <span className="text-sm font-semibold tracking-wider text-cyan-400">
              PERFIL
            </span>

            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              Perfil profesional
            </h3>
          </div>

          <div className="space-y-5 text-sm leading-8 text-slate-400 sm:text-base">
            <p>
              Soy {personalInfo.fullName}, profesional técnico titulado
              en Ingeniería de Software con Inteligencia Artificial.
              Tengo experiencia en desarrollo de aplicaciones web,
              mantenimiento de sistemas, gestión de bases de datos
              y automatización de procesos.
            </p>

            <p>
              Me interesa crear aplicaciones eficientes, mantenibles
              y escalables, aplicando buenas prácticas de desarrollo
              y aprendizaje continuo.
            </p>
          </div>

          <div className="mt-auto border-t border-white/10 pt-6">
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                <MapPin
                  className="text-cyan-400"
                  size={20}
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="text-xs text-slate-500">Ubicación</p>
                <p className="mt-1 font-medium text-slate-300">
                  {personalInfo.location}
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Formación y experiencia */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          <article className="rounded-2xl border border-white/10 bg-[#0c1422] p-6 transition-colors hover:border-cyan-400/30 sm:p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10">
              <GraduationCap
                className="text-cyan-400"
                size={27}
                aria-hidden="true"
              />
            </div>

            <p className="text-sm font-medium text-slate-500">
              Formación académica
            </p>

            <h3 className="mt-3 text-lg font-bold leading-relaxed text-white">
              {education.degree}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {education.institution}
            </p>

            <p className="mt-2 text-sm text-cyan-400">
              {education.period}
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#0c1422] p-6 transition-colors hover:border-cyan-400/30 sm:p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10">
              <BriefcaseBusiness
                className="text-cyan-400"
                size={25}
                aria-hidden="true"
              />
            </div>

            <p className="text-sm font-medium text-slate-500">
              Experiencia profesional
            </p>

            <h3 className="mt-3 text-lg font-bold text-white">
              Desarrollo de software
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Experiencia en entornos empresariales y desarrollo web.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
