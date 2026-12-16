
import {
  ExternalLink,
  FolderGit2,
} from "lucide-react";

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
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#0c1422] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-400/5 sm:p-7">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10">
          <FolderGit2
            className="text-cyan-400"
            size={25}
            aria-hidden="true"
          />
        </div>

        <div className="flex items-center gap-3">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver código de ${title} en GitHub`}
              title="Ver código en GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <FolderGit2 size={19} aria-hidden="true" />
            </a>
          )}

          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver demostración de ${title}`}
              title="Ver demostración"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <ExternalLink size={19} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <h3 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
        {title}
      </h3>

      <p className="mb-6 flex-1 whitespace-pre-line text-sm leading-8 text-slate-400 sm:text-base">
        {description}
      </p>

      {technologies.length > 0 && (
        <div className="border-t border-white/10 pt-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Tecnologías utilizadas
          </p>

          <ul className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 text-xs font-medium text-cyan-300"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
