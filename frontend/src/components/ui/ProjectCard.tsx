
import { ExternalLink, FolderGit2 } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  githubUrl,
  demoUrl,
}: ProjectCardProps) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-[#0c1422] p-6 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50">
      <div className="mb-6 flex items-center justify-between">
        <div className="rounded-xl bg-cyan-400/10 p-3">
          <FolderGit2 className="text-cyan-400" size={26} />
        </div>

        <div className="flex gap-3">
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noreferrer"
              aria-label="Ver código en GitHub"
              className="text-slate-400 hover:text-cyan-400">
              <FolderGit2 size={20} />
            </a>
          )}

          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noreferrer"
              aria-label="Ver demostración"
              className="text-slate-400 hover:text-cyan-400">
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      <h3 className="mb-3 text-xl font-bold text-white">
        {title}
      </h3>

      <p className="mb-6 leading-7 text-slate-400">
        {description}
      </p>

      <div className="flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs text-cyan-300"
          >
            {technology}
          </span>
        ))}
      </div>
    </article>
  );
}
