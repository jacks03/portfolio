
import SectionTitle from "../components/ui/SectionTitle";
import ProjectCard from "../components/ui/ProjectCard";
import { useProjects } from "../hooks/useProjects";

export default function Projects() {
  const { projects, loading, error } = useProjects();

  return (
    <section id="projects" className="section-container">
      <SectionTitle
        eyebrow="Portafolio"
        title="Proyectos destacados"
        description="Espacio destinado a mis desarrollos y soluciones de software."
      />

      {loading && (
        <p className="py-10 text-center text-slate-400">
          Cargando proyectos...
        </p>
      )}

      {error && (
        <p className="py-10 text-center text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && projects.length === 0 && (
        <div className="rounded-2xl border border-dashed border-cyan-400/30 bg-[#0c1422] p-10 text-center">
          <h3 className="text-xl font-bold text-white">
            Próximamente, mis proyectos
          </h3>

          <p className="mx-auto mt-3 max-w-lg leading-7 text-slate-400">
            Aquí publicaré mis aplicaciones Full Stack,
            repositorios, tecnologías utilizadas y demostraciones.
          </p>
        </div>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
