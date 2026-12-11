import { useCallback, useEffect, useState } from "react";
import ProjectForm from "../../components/admin/ProjectForm";

import { Link } from "react-router-dom";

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

  return (
    <main className="min-h-screen bg-[#070b14] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              to="/admin/dashboard"
              className="mb-3 inline-block text-sm text-gray-400 hover:text-white"
            >
              ← Volver al dashboard
            </Link>

            <h1 className="text-3xl font-bold">Gestión de proyectos</h1>

            <p className="mt-2 text-gray-400">
              Administra los proyectos de tu portafolio.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedProject(null);
              setShowForm(true);
            }}
            disabled={showForm}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700 disabled:opacity-50"
          >
            Nuevo proyecto
          </button>
        </header>

        {showForm && (
          <div className="mb-8">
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
          </div>
        )}

        {loading && <p className="text-gray-400">Cargando proyectos...</p>}

        {error && (
          <p role="alert" className="text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && projects.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-[#111827] p-8 text-center">
            <p className="text-gray-400">
              Todavía no hay proyectos registrados.
            </p>
          </div>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#111827]">
            <table className="w-full text-left">
              <thead className="border-b border-white/10 text-sm text-gray-400">
                <tr>
                  <th className="px-6 py-4">Proyecto</th>
                  <th className="px-6 py-4">Tecnologías</th>
                  <th className="px-6 py-4">Estado</th>
                  <th className="px-6 py-4">Destacado</th>
                  <th className="px-6 py-4">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {projects.map((project) => (
                  <tr
                    key={project.id}
                    className="border-b border-white/5 last:border-0"
                  >
                    <td className="px-6 py-4 font-medium">{project.title}</td>

                    <td className="px-6 py-4 text-sm text-gray-400">
                      {project.technologies.join(", ")}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={
                          project.published ? "text-green-400" : "text-gray-400"
                        }
                      >
                        {project.published ? "Publicado" : "Borrador"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      {project.featured ? "Sí" : "No"}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedProject(project);
                            setShowForm(true);
                          }}
                          className="rounded-lg bg-blue-600/10 px-4 py-2 text-sm font-medium text-blue-400 transition hover:bg-blue-600/20"
                        >
                          Editar
                        </button>

                        <button
                          onClick={() => handleDeleteProject(project)}
                          className="rounded-lg bg-red-600/10 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-600/20"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
