
import { FolderGit2 } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
//import ProjectCard from "../components/ui/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <SectionTitle
        eyebrow="Portafolio"
        title="Proyectos destacados"
        description="Espacio destinado a mis desarrollos y soluciones de software."
      />

      <div className="rounded-2xl border border-dashed border-cyan-400/30 bg-[#0c1422] p-10 text-center">
        <FolderGit2 className="mx-auto mb-5 text-cyan-400" size={42} />

        <h3 className="text-xl font-bold text-white">
          Próximamente, mis proyectos
        </h3>

        <p className="mx-auto mt-3 max-w-lg leading-7 text-slate-400">
          Aquí publicaré mis aplicaciones Full Stack, repositorios,
          tecnologías utilizadas y demostraciones de funcionamiento.
        </p>
      </div>

      {/* Los proyectos reales se incorporarán después de revisar GitHub. */}
    </section>
  );
}
