
import { GraduationCap, MapPin, BriefcaseBusiness } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import { education, personalInfo } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="section-container">
      <SectionTitle
        eyebrow="Conóceme"
        title="Sobre mí"
        description="Mi formación, experiencia y pasión por construir soluciones tecnológicas."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#0c1422] p-8">
          <h3 className="mb-5 text-2xl font-bold text-white">
            Perfil profesional
          </h3>

          <p className="leading-8 text-slate-400">
            Soy {personalInfo.fullName}, profesional técnico titulado
            en Ingeniería de Software con Inteligencia Artificial.
            Tengo experiencia en desarrollo de aplicaciones web,
            mantenimiento de sistemas, gestión de bases de datos
            y automatización de procesos.
          </p>

          <p className="mt-5 leading-8 text-slate-400">
            Me interesa crear aplicaciones eficientes, mantenibles
            y escalables, aplicando buenas prácticas de desarrollo
            y aprendizaje continuo.
          </p>

          <div className="mt-8 flex items-center gap-3 text-slate-400">
            <MapPin className="text-cyan-400" size={20} />
            {personalInfo.location}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-[#0c1422] p-7">
            <GraduationCap className="mb-4 text-cyan-400" size={30} />
            <p className="text-sm text-slate-500">Formación académica</p>
            <h3 className="mt-2 text-lg font-bold text-white">
              {education.degree}
            </h3>
            <p className="mt-2 text-slate-400">
              {education.institution} · {education.period}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0c1422] p-7">
            <BriefcaseBusiness className="mb-4 text-cyan-400" size={30} />
            <p className="text-sm text-slate-500">Experiencia profesional</p>
            <h3 className="mt-2 text-lg font-bold text-white">
              Desarrollo de software
            </h3>
            <p className="mt-2 text-slate-400">
              Experiencia en entornos empresariales y desarrollo web.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
