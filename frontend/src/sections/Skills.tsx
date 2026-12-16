
import {
  Code2,
  Database,
  Server,
  Wrench,
} from "lucide-react";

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
    {},
  );

  const categories = Object.entries(groupedSkills);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-container"
    >
      <SectionTitle
        eyebrow="Tecnologías"
        title="Habilidades técnicas"
        description="Herramientas y tecnologías que forman parte de mi experiencia profesional."
      />

      {/* Cargando */}
      {loading && (
        <div
          role="status"
          aria-live="polite"
          className="grid gap-6 sm:grid-cols-2"
        >
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="animate-pulse rounded-2xl border border-white/10 bg-[#0c1422] p-7"
            >
              <div className="mb-6 h-7 w-40 rounded bg-white/10" />

              <div className="flex flex-wrap gap-3">
                <div className="h-9 w-24 rounded-lg bg-white/10" />
                <div className="h-9 w-20 rounded-lg bg-white/10" />
                <div className="h-9 w-28 rounded-lg bg-white/10" />
              </div>
            </div>
          ))}

          <span className="sr-only">Cargando habilidades técnicas...</span>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-400/20 bg-red-400/5 px-6 py-8 text-center"
        >
          <p className="font-semibold text-red-400">
            No fue posible cargar las habilidades.
          </p>

          <p className="mt-2 text-sm text-slate-400">
            {error}
          </p>
        </div>
      )}

      {/* Sin habilidades */}
      {!loading && !error && categories.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-[#0c1422] px-6 py-10 text-center">
          <Code2
            className="mx-auto mb-4 text-slate-500"
            size={32}
            aria-hidden="true"
          />

          <p className="text-slate-400">
            Próximamente se publicarán mis habilidades técnicas.
          </p>
        </div>
      )}

      {/* Habilidades */}
      {!loading && !error && categories.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2">
          {categories.map(([category, categorySkills], index) => {
            const Icon = icons[index % icons.length];

            return (
              <article
                key={category}
                className="rounded-2xl border border-white/10 bg-[#0c1422] p-6 transition-colors hover:border-cyan-400/40 sm:p-7"
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                    <Icon
                      className="text-cyan-400"
                      size={24}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {category}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2.5">
                  {[...categorySkills]
                    .sort((a, b) => a.position - b.position)
                    .map((skill) => (
                      <li
                        key={skill.id}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                      >
                        {skill.name}
                      </li>
                    ))}
                </ul>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
