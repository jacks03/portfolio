
import { Code2, Database, Server, Wrench } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import { skills } from "../data/portfolio";

const icons = [Code2, Server, Database, Wrench];

export default function Skills() {
  return (
    <section id="skills" className="section-container">
      <SectionTitle
        eyebrow="Tecnologías"
        title="Habilidades técnicas"
        description="Herramientas y tecnologías que forman parte de mi experiencia profesional."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group, index) => {
          const Icon = icons[index];

          return (
            <article
              key={group.category}
              className="rounded-2xl border border-white/10 bg-[#0c1422] p-7 transition hover:border-cyan-400/40"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-cyan-400/10 p-3">
                  <Icon className="text-cyan-400" size={24} />
                </div>

                <h3 className="text-xl font-bold text-white">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
