
import SectionTitle from "../components/ui/SectionTitle";
import ProjectCard from "../components/ui/ProjectCard";
import { useProjects } from "../hooks/useProjects";

export default function Projects() {
  const { projects, loading, error } = useProjects();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-container"
    >
      <SectionTitle
        id="projects-heading"
        eyebrow="Portafolio"
        title="Proyectos destacados"
        description="Una selección de mis desarrollos y soluciones de software, junto con las tecnologías utilizadas."
      />

      {loading && (
        <div
          role="status"
          aria-live="polite"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="animate-pulse rounded-2xl border border-white/10 bg-[#0c1422] p-7"
            >
              <div className="mb-6 h-12 w-12 rounded-xl bg-white/10" />
              <div className="mb-4 h-6 w-40 rounded bg-white/10" />
              <div className="mb-2 h-4 w-full rounded bg-white/10" />
              <div className="mb-6 h-4 w-3/4 rounded bg-white/10" />
              <div className="flex gap-2">
                <div className="h-7 w-20 rounded-lg bg-white/10" />
                <div className="h-7 w-24 rounded-lg bg-white/10" />
              </div>
            </div>
          ))}
          <span className="sr-only">Cargando proyectos...</span>
        </div>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-400/20 bg-red-400/5 px-6 py-8 text-center"
        >
          <p className="font-semibold text-red-400">
            No fue posible cargar los proyectos.
          </p>
          <p className="mt-2 text-sm text-slate-400">{error}</p>
        </div>
      )}

      {!loading && !error && projects.length === 0 && (
        <div className="rounded-2xl border border-dashed border-cyan-400/30 bg-[#0c1422] px-6 py-12 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10">
            <span className="text-2xl text-cyan-400">&lt;/&gt;</span>
          </div>

          <h3 className="text-xl font-bold text-white">
            Próximamente, mis proyectos
          </h3>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
            Aquí compartiré mis aplicaciones Full Stack,
            repositorios, tecnologías utilizadas y demostraciones.
          </p>
        </div>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              githubUrl={project.githubUrl ?? undefined}
              demoUrl={project.demoUrl ?? undefined}
            />
          ))}
        </div>
      )}
    </section>
  );
}
