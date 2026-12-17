
import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  Code2,
  FolderKanban,
  Plus,
  Pencil,
  Trash2,
  Star,
  CheckCircle2,
  Clock3,
  RefreshCw,
  AlertCircle,
  Layers3,
} from "lucide-react";
import { Link } from "react-router-dom";
import ProjectForm from "../../components/admin/ProjectForm";
import {
  getAllProjects,
  deleteProject,
  type Project,
} from "../../services/projects.service";

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const loadProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllProjects();
      setProjects(response.data);
    } catch {
      setError("No se pudieron cargar los proyectos.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteProject = async (project: Project) => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar el proyecto "${project.title}"? Esta acción no se puede deshacer.`,
    );

    if (!confirmed) return;

    try {
      await deleteProject(project.id);
      await loadProjects();
    } catch {
      setError("No se pudo eliminar el proyecto.");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadProjects();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadProjects]);

  const publishedCount = projects.filter((project) => project.published).length;
  const featuredCount = projects.filter((project) => project.featured).length;
  const draftCount = projects.length - publishedCount;

  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      <header className="sticky top-0 z-30 border-b border-white/5 bg-[#070b14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
              <Code2 size={22} className="text-cyan-400" />
            </div>
            <div>
              <p className="font-bold tracking-wide">KJARIS<span className="text-cyan-400">.DEV</span></p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                Panel administrativo
              </p>
            </div>
          </Link>

          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-400"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              <FolderKanban size={15} />
              Gestión de contenido
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Mis proyectos<span className="text-cyan-400">.</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-400">
              Administra, organiza y actualiza los proyectos que forman parte
              de tu portafolio profesional.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedProject(null);
              setShowForm(true);
            }}
            disabled={showForm}
            className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-[#070b14] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={18} />
            Nuevo proyecto
          </button>
        </section>

        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">Total proyectos</span>
              <FolderKanban size={19} className="text-cyan-400" />
            </div>
            <p className="text-3xl font-bold">{projects.length}</p>
            <p className="mt-1 text-xs text-gray-500">Registrados en el portafolio</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">Publicados</span>
              <CheckCircle2 size={19} className="text-emerald-400" />
            </div>
            <p className="text-3xl font-bold">{publishedCount}</p>
            <p className="mt-1 text-xs text-gray-500">Visibles en el portafolio</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">Borradores</span>
              <Clock3 size={19} className="text-amber-400" />
            </div>
            <p className="text-3xl font-bold">{draftCount}</p>
            <p className="mt-1 text-xs text-gray-500">Pendientes de publicación</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">Destacados</span>
              <Star size={19} className="text-violet-400" />
            </div>
            <p className="text-3xl font-bold">{featuredCount}</p>
            <p className="mt-1 text-xs text-gray-500">Proyectos destacados</p>
          </div>
        </section>

        {showForm && (
          <section className="mb-8 rounded-2xl border border-cyan-400/20 bg-[#0d1422] p-5 sm:p-7">
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                {selectedProject ? "Editar contenido" : "Nuevo contenido"}
              </p>
              <h2 className="mt-2 text-xl font-bold">
                {selectedProject ? "Actualizar proyecto" : "Crear proyecto"}
              </h2>
            </div>

            <ProjectForm
              key={selectedProject?.id ?? "new-project"}
              project={selectedProject ?? undefined}
              onSuccess={() => {
                setShowForm(false);
                setSelectedProject(null);
                loadProjects();
              }}
              onCancel={() => {
                setShowForm(false);
                setSelectedProject(null);
              }}
            />
          </section>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 flex flex-col gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3 text-sm text-red-400">
              <AlertCircle size={19} />
              {error}
            </div>
            <button
              onClick={loadProjects}
              className="flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300"
            >
              <RefreshCw size={15} />
              Reintentar
            </button>
          </div>
        )}

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1422]">
          <div className="flex flex-col gap-3 border-b border-white/5 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="font-bold">Listado de proyectos</h2>
              <p className="mt-1 text-xs text-gray-500">
                Gestiona los proyectos registrados.
              </p>
            </div>

            <button
              onClick={loadProjects}
              disabled={loading}
              aria-label="Actualizar proyectos"
              className="flex w-fit items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-400 disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              Actualizar
            </button>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center gap-3 px-5 py-16 text-gray-400">
              <RefreshCw size={25} className="animate-spin text-cyan-400" />
              <p className="text-sm">Cargando proyectos...</p>
            </div>
          ) : !error && projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Layers3 size={25} className="text-gray-500" />
              </div>
              <h3 className="font-semibold">Todavía no hay proyectos</h3>
              <p className="mt-2 max-w-sm text-sm text-gray-500">
                Agrega tu primer proyecto para comenzar a construir tu portafolio.
              </p>
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setShowForm(true);
                }}
                className="mt-5 flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-bold text-[#070b14] transition hover:bg-cyan-300"
              >
                <Plus size={16} />
                Crear proyecto
              </button>
            </div>
          ) : !error && (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left">
                  <thead className="border-b border-white/5 bg-white/[0.02] text-xs uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Proyecto</th>
                      <th className="px-6 py-4 font-semibold">Tecnologías</th>
                      <th className="px-6 py-4 font-semibold">Estado</th>
                      <th className="px-6 py-4 font-semibold">Destacado</th>
                      <th className="px-6 py-4 text-right font-semibold">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {projects.map((project) => (
                      <tr key={project.id} className="transition hover:bg-white/[0.02]">
                        <td className="px-6 py-5">
                          <p className="font-semibold">{project.title}</p>
                          <p className="mt-1 text-xs text-gray-500">
                            ID: {project.id}
                          </p>
                        </td>

                        <td className="max-w-xs px-6 py-5">
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((technology) => (
                              <span
                                key={technology}
                                className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-gray-400"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                            project.published
                              ? "bg-emerald-400/10 text-emerald-400"
                              : "bg-amber-400/10 text-amber-400"
                          }`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${
                              project.published ? "bg-emerald-400" : "bg-amber-400"
                            }`} />
                            {project.published ? "Publicado" : "Borrador"}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          {project.featured ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-400">
                              <Star size={14} />
                              Destacado
                            </span>
                          ) : (
                            <span className="text-xs text-gray-500">No</span>
                          )}
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => {
                                setSelectedProject(project);
                                setShowForm(true);
                              }}
                              disabled={showForm}
                              aria-label={`Editar ${project.title}`}
                              className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-2 text-cyan-400 transition hover:bg-cyan-400/15 disabled:opacity-40"
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteProject(project)}
                              aria-label={`Eliminar ${project.title}`}
                              className="rounded-lg border border-red-400/20 bg-red-400/5 p-2 text-red-400 transition hover:bg-red-400/15"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid gap-3 p-4 md:hidden">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="break-words font-semibold">{project.title}</h3>
                        <p className="mt-1 text-xs text-gray-500">ID: {project.id}</p>
                      </div>
                      {project.featured && (
                        <Star size={17} className="shrink-0 text-violet-400" />
                      )}
                    </div>

                    <div className="my-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-gray-400"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs ${
                        project.published
                          ? "bg-emerald-400/10 text-emerald-400"
                          : "bg-amber-400/10 text-amber-400"
                      }`}>
                        {project.published ? "Publicado" : "Borrador"}
                      </span>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedProject(project);
                            setShowForm(true);
                          }}
                          disabled={showForm}
                          aria-label={`Editar ${project.title}`}
                          className="rounded-lg border border-cyan-400/20 p-2 text-cyan-400 disabled:opacity-40"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(project)}
                          aria-label={`Eliminar ${project.title}`}
                          className="rounded-lg border border-red-400/20 p-2 text-red-400"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>

        <footer className="mt-8 flex flex-col gap-2 border-t border-white/5 pt-5 text-xs text-gray-600 sm:flex-row sm:items-center sm:justify-between">
          <p>KJARIS.DEV · Panel administrativo</p>
          <p>Gestión de proyectos</p>
        </footer>
      </div>
    </main>
  );
}
