
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  AlertCircle,
  Building2,
  Hash,
  Clock3,
} from "lucide-react";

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

  const currentExperiences = experiences.filter(
    (experience) => experience.current,
  ).length;

  const finishedExperiences = experiences.filter(
    (experience) => !experience.current,
  ).length;

  const formatDate = (date: string | Date) =>
    new Date(date).toLocaleDateString("es-PE", {
      month: "short",
      year: "numeric",
    });

  const getPeriod = (experience: Experience) => {
    const start = formatDate(experience.startDate);

    const end = experience.current
      ? "Actualidad"
      : experience.endDate
        ? formatDate(experience.endDate)
        : "No especificado";

    return `${start} - ${end}`;
  };

  return (
    <main className="min-h-screen bg-[#070b14] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <Link
              to="/admin/dashboard"
              className="flex items-center gap-2 text-sm font-semibold tracking-wider text-white transition hover:text-cyan-400"
            >
              <span className="text-cyan-400">KJARIS</span>
              <span className="text-gray-500">.DEV</span>
            </Link>

            <Link
              to="/admin/dashboard"
              className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-cyan-400"
            >
              <ArrowLeft size={16} />
              Dashboard
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                <span className="h-px w-7 bg-cyan-400" />
                Administración
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Experiencia profesional
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-400">
                Gestiona tu trayectoria laboral, cargos y experiencias
                profesionales.
              </p>
            </div>

            <button
              onClick={() => {
                setSelectedExperience(null);
                setShowForm(true);
              }}
              disabled={showForm}
              className="flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-bold text-[#070b14] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={18} />
              Nueva experiencia
            </button>
          </div>
        </header>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#111827] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">
                Total experiencias
              </span>
              <BriefcaseBusiness size={19} className="text-cyan-400" />
            </div>

            <p className="text-3xl font-bold">{experiences.length}</p>
            <p className="mt-1 text-xs text-gray-500">
              Registros profesionales
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111827] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">
                Experiencias actuales
              </span>
              <Clock3 size={19} className="text-emerald-400" />
            </div>

            <p className="text-3xl font-bold">{currentExperiences}</p>
            <p className="mt-1 text-xs text-gray-500">
              Actividad profesional vigente
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111827] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">
                Experiencias finalizadas
              </span>
              <CalendarDays size={19} className="text-violet-400" />
            </div>

            <p className="text-3xl font-bold">{finishedExperiences}</p>
            <p className="mt-1 text-xs text-gray-500">
              Trayectoria acumulada
            </p>
          </div>
        </section>

        {/* Form */}
        {showForm && (
          <section className="mb-8">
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
          </section>
        )}

        {/* List header */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Historial profesional</h2>
            <p className="mt-1 text-xs text-gray-500">
              Experiencias registradas en tu portafolio.
            </p>
          </div>

          <button
            onClick={loadExperiences}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-gray-400 transition hover:border-cyan-400/40 hover:text-cyan-400 disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={loading ? "animate-spin" : ""}
            />
            Actualizar
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-2xl border border-white/10 bg-[#111827] px-6 py-16 text-center">
            <RefreshCw
              size={28}
              className="mx-auto mb-4 animate-spin text-cyan-400"
            />
            <p className="text-sm text-gray-400">
              Cargando experiencias profesionales...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center"
          >
            <AlertCircle
              size={28}
              className="mx-auto mb-3 text-red-400"
            />
            <p className="text-sm text-red-400">{error}</p>

            <button
              onClick={loadExperiences}
              className="mt-4 rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && experiences.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/15 bg-[#111827]/60 px-6 py-16 text-center">
            <BriefcaseBusiness
              size={38}
              className="mx-auto mb-4 text-gray-600"
            />

            <h3 className="font-semibold text-gray-300">
              Todavía no hay experiencias profesionales
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Agrega tu primera experiencia para mostrar tu trayectoria.
            </p>

            <button
              onClick={() => {
                setSelectedExperience(null);
                setShowForm(true);
              }}
              disabled={showForm}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-bold text-[#070b14] transition hover:bg-cyan-400 disabled:opacity-50"
            >
              <Plus size={16} />
              Agregar experiencia
            </button>
          </div>
        )}

        {/* Experiences */}
        {!loading && !error && experiences.length > 0 && (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-2xl border border-white/10 bg-[#111827] md:block">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-white/10 bg-white/[0.02] text-xs uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-6 py-5">Empresa</th>
                      <th className="px-6 py-5">Cargo</th>
                      <th className="px-6 py-5">Periodo</th>
                      <th className="px-6 py-5">Estado</th>
                      <th className="px-6 py-5">Orden</th>
                      <th className="px-6 py-5 text-right">Acciones</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/5">
                    {experiences.map((experience) => (
                      <tr
                        key={experience.id}
                        className="transition hover:bg-white/[0.02]"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/10 bg-cyan-400/5">
                              <Building2
                                size={19}
                                className="text-cyan-400"
                              />
                            </div>

                            <span className="font-semibold text-gray-200">
                              {experience.company}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-400">
                          {experience.position}
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-400">
                          <div className="flex items-center gap-2">
                            <CalendarDays
                              size={15}
                              className="text-gray-500"
                            />
                            {getPeriod(experience)}
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          {experience.current ? (
                            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              Actual
                            </span>
                          ) : (
                            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-400">
                              Finalizada
                            </span>
                          )}
                        </td>

                        <td className="px-6 py-5">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1.5 text-xs font-medium text-gray-400">
                            <Hash size={12} />
                            {experience.positionOrder}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => {
                                setSelectedExperience(experience);
                                setShowForm(true);
                              }}
                              disabled={showForm}
                              aria-label={`Editar experiencia en ${experience.company}`}
                              title="Editar"
                              className="rounded-lg border border-white/10 p-2.5 text-gray-400 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-400 disabled:opacity-40"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              onClick={() =>
                                handleDeleteExperience(experience)
                              }
                              aria-label={`Eliminar experiencia en ${experience.company}`}
                              title="Eliminar"
                              className="rounded-lg border border-white/10 p-2.5 text-gray-400 transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400"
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
            </div>

            {/* Mobile cards */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {experiences.map((experience) => (
                <article
                  key={experience.id}
                  className="rounded-2xl border border-white/10 bg-[#111827] p-5"
                >
                  <div className="mb-4 flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/10 bg-cyan-400/5">
                      <Building2 size={21} className="text-cyan-400" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold leading-snug text-white">
                        {experience.company}
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        {experience.position}
                      </p>
                    </div>

                    {experience.current ? (
                      <span className="shrink-0 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium text-emerald-400">
                        Actual
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-gray-400">
                        Finalizada
                      </span>
                    )}
                  </div>

                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-3">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <CalendarDays size={14} />
                      {getPeriod(experience)}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Hash size={13} />
                      Orden {experience.positionOrder}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedExperience(experience);
                        setShowForm(true);
                      }}
                      disabled={showForm}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 py-2.5 text-sm font-medium text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-400 disabled:opacity-40"
                    >
                      <Pencil size={15} />
                      Editar
                    </button>

                    <button
                      onClick={() =>
                        handleDeleteExperience(experience)
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 py-2.5 text-sm font-medium text-gray-300 transition hover:border-red-400/30 hover:text-red-400"
                    >
                      <Trash2 size={15} />
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
