
import { Code2, Database, Server, Wrench } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import { useSkills } from "../hooks/useSkills";

const icons = [Code2, Server, Database, Wrench];

export default function Skills() {
  const { skills, loading, error } = useSkills();

  const groupedSkills = skills.reduce<Record<string, typeof skills>>(
    (groups, skill) => {
      if (!groups[skill.category]) {
        groups[skill.category] = [];
      }

      groups[skill.category].push(skill);

      return groups;
    },
    {}
  );

  const categories = Object.entries(groupedSkills);

  return (
    <section id="skills" className="section-container">
      <SectionTitle
        eyebrow="Tecnologías"
        title="Habilidades técnicas"
        description="Herramientas y tecnologías que forman parte de mi experiencia profesional."
      />

      {loading && (
        <p className="py-10 text-center text-slate-400">
          Cargando habilidades...
        </p>
      )}

      {error && (
        <p className="py-10 text-center text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && categories.length === 0 && (
        <p className="py-10 text-center text-slate-400">
          Próximamente se publicarán mis habilidades técnicas.
        </p>
      )}

      {!loading && !error && categories.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2">
          {categories.map(([category, categorySkills], index) => {
            const Icon = icons[index % icons.length];

            return (
              <article
                key={category}
                className="rounded-2xl border border-white/10 bg-[#0c1422] p-7 transition hover:border-cyan-400/40"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-xl bg-cyan-400/10 p-3">
                    <Icon className="text-cyan-400" size={24} />
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {[...categorySkills]
                    .sort((a, b) => a.position - b.position)
                    .map((skill) => (
                      <span
                        key={skill.id}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
                      >
                        {skill.name}
                      </span>
                    ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
