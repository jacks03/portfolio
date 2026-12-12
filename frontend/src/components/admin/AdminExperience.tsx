import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import ExperienceForm from "../../components/admin/ExperienceForm";

import {
  getAllExperiences,
  deleteExperience,
  type Experience,
} from "../../services/experience.service";

export default function AdminExperience() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedExperience, setSelectedExperience] =
    useState<Experience | null>(null);

  const loadExperiences = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllExperiences();
      setExperiences(response);
    } catch {
      setError("No se pudieron cargar las experiencias profesionales.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteExperience = async (experience: Experience) => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar la experiencia en "${experience.company}"? Esta acción no se puede deshacer.`,
    );

    if (!confirmed) return;

    try {
      await deleteExperience(experience.id);
      await loadExperiences();
    } catch {
      setError("No se pudo eliminar la experiencia profesional.");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadExperiences();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadExperiences]);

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

            <h1 className="text-3xl font-bold">
              Gestión de experiencia profesional
            </h1>

            <p className="mt-2 text-gray-400">
              Administra tu trayectoria y experiencia laboral.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedExperience(null);
              setShowForm(true);
            }}
            disabled={showForm}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700 disabled:opacity-50"
          >
            Nueva experiencia
          </button>
        </header>

        {showForm && (
          <div className="mb-8">
            <ExperienceForm
              key={selectedExperience?.id ?? "new-experience"}
              experience={selectedExperience ?? undefined}
              onSuccess={() => {
                setShowForm(false);
                setSelectedExperience(null);
                loadExperiences();
              }}
              onCancel={() => {
                setShowForm(false);
                setSelectedExperience(null);
              }}
            />
          </div>
        )}

        {loading && (
          <p className="text-gray-400">
            Cargando experiencias profesionales...
          </p>
        )}

        {error && (
          <p role="alert" className="text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && experiences.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-[#111827] p-8 text-center">
            <p className="text-gray-400">
              Todavía no hay experiencias profesionales registradas.
            </p>
          </div>
        )}
      </div>

      {!loading && !error && experiences.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#111827]">
          <table className="w-full text-left">
            <thead className="border-b border-white/10 text-sm text-gray-400">
              <tr>
                <th className="px-6 py-4">Empresa</th>
                <th className="px-6 py-4">Cargo</th>
                <th className="px-6 py-4">Periodo</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Orden</th>
                <th className="px-6 py-4">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {experiences.map((experience) => (
                <tr
                  key={experience.id}
                  className="border-b border-white/5 last:border-0"
                >
                  <td className="px-6 py-4 font-medium">
                    {experience.company}
                  </td>

                  <td className="px-6 py-4 text-gray-400">
                    {experience.position}
                  </td>

                  <td className="px-6 py-4 text-gray-400">
                    {new Date(experience.startDate).toLocaleDateString("es-PE")}
                    {" - "}
                    {experience.current
                      ? "Actualidad"
                      : experience.endDate
                        ? new Date(experience.endDate).toLocaleDateString(
                            "es-PE",
                          )
                        : "No especificado"}
                  </td>

                  <td className="px-6 py-4">
                    {experience.current ? (
                      <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                        Actual
                      </span>
                    ) : (
                      <span className="rounded-full bg-gray-500/10 px-3 py-1 text-xs text-gray-400">
                        Finalizada
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4 text-gray-400">
                    {experience.positionOrder}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedExperience(experience);
                          setShowForm(true);
                        }}
                        className="rounded-lg bg-blue-600/10 px-4 py-2 text-sm font-medium text-blue-400 transition hover:bg-blue-600/20"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => handleDeleteExperience(experience)}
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
    </main>
  );
}
