
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  CalendarDays,
  ExternalLink,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  AlertCircle,
  GraduationCap,
  Building2,
} from "lucide-react";

import CertificationForm from "../../components/admin/CertificationForm";

import {
  getAllCertifications,
  deleteCertification,
  type Certification,
} from "../../services/certifications.service";

export default function AdminCertifications() {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedCertification, setSelectedCertification] =
    useState<Certification | null>(null);

  const loadCertifications = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllCertifications();
      setCertifications(response);
    } catch {
      setError("No se pudieron cargar las certificaciones.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteCertification = async (
    certification: Certification,
  ) => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar la certificación "${certification.title}"? Esta acción no se puede deshacer.`,
    );

    if (!confirmed) return;

    try {
      await deleteCertification(certification.id);
      await loadCertifications();
    } catch {
      setError("No se pudo eliminar la certificación.");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadCertifications();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadCertifications]);

  const institutions = new Set(
    certifications.map((certification) => certification.institution),
  ).size;

  const withCredential = certifications.filter(
    (certification) => certification.credentialUrl,
  ).length;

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
                Mis certificaciones
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-400">
                Gestiona tus certificaciones, instituciones y credenciales
                profesionales.
              </p>
            </div>

            <button
              onClick={() => {
                setSelectedCertification(null);
                setShowForm(true);
              }}
              disabled={showForm}
              className="flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-bold text-[#070b14] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={18} />
              Nueva certificación
            </button>
          </div>
        </header>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#111827] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">
                Total certificaciones
              </span>
              <Award size={19} className="text-cyan-400" />
            </div>

            <p className="text-3xl font-bold">{certifications.length}</p>
            <p className="mt-1 text-xs text-gray-500">
              Registros en tu portafolio
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111827] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">
                Instituciones
              </span>
              <Building2 size={19} className="text-violet-400" />
            </div>

            <p className="text-3xl font-bold">{institutions}</p>
            <p className="mt-1 text-xs text-gray-500">
              Entidades certificadoras
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111827] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">
                Credenciales disponibles
              </span>
              <ExternalLink size={19} className="text-emerald-400" />
            </div>

            <p className="text-3xl font-bold">{withCredential}</p>
            <p className="mt-1 text-xs text-gray-500">
              Certificaciones con enlace
            </p>
          </div>
        </section>

        {/* Form */}
        {showForm && (
          <section className="mb-8">
            <CertificationForm
              key={selectedCertification?.id ?? "new-certification"}
              certification={selectedCertification ?? undefined}
              onSuccess={() => {
                setShowForm(false);
                setSelectedCertification(null);
                loadCertifications();
              }}
              onCancel={() => {
                setShowForm(false);
                setSelectedCertification(null);
              }}
            />
          </section>
        )}

        {/* List header */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Listado de certificaciones</h2>
            <p className="mt-1 text-xs text-gray-500">
              Registros almacenados en tu portafolio.
            </p>
          </div>

          <button
            onClick={loadCertifications}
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
              Cargando certificaciones...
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
              onClick={loadCertifications}
              className="mt-4 rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && certifications.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/15 bg-[#111827]/60 px-6 py-16 text-center">
            <GraduationCap
              size={38}
              className="mx-auto mb-4 text-gray-600"
            />

            <h3 className="font-semibold text-gray-300">
              Todavía no hay certificaciones
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Agrega tu primera certificación para mostrarla en tu portafolio.
            </p>

            <button
              onClick={() => {
                setSelectedCertification(null);
                setShowForm(true);
              }}
              disabled={showForm}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-bold text-[#070b14] transition hover:bg-cyan-400 disabled:opacity-50"
            >
              <Plus size={16} />
              Agregar certificación
            </button>
          </div>
        )}

        {/* Desktop table */}
        {!loading && !error && certifications.length > 0 && (
          <>
            <div className="hidden overflow-hidden rounded-2xl border border-white/10 bg-[#111827] md:block">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-white/10 bg-white/[0.02] text-xs uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-6 py-5">Certificación</th>
                      <th className="px-6 py-5">Institución</th>
                      <th className="px-6 py-5">Fecha de emisión</th>
                      <th className="px-6 py-5">Credencial</th>
                      <th className="px-6 py-5 text-right">Acciones</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/5">
                    {certifications.map((certification) => (
                      <tr
                        key={certification.id}
                        className="transition hover:bg-white/[0.02]"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/10 bg-cyan-400/5">
                              <Award
                                size={19}
                                className="text-cyan-400"
                              />
                            </div>

                            <span className="font-semibold text-gray-200">
                              {certification.title}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-400">
                          {certification.institution}
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-400">
                          <div className="flex items-center gap-2">
                            <CalendarDays
                              size={15}
                              className="text-gray-500"
                            />
                            {new Date(
                              certification.issueDate,
                            ).toLocaleDateString("es-PE")}
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          {certification.credentialUrl ? (
                            <a
                              href={certification.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
                            >
                              Ver credencial
                              <ExternalLink size={14} />
                            </a>
                          ) : (
                            <span className="text-xs text-gray-600">
                              No disponible
                            </span>
                          )}
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => {
                                setSelectedCertification(certification);
                                setShowForm(true);
                              }}
                              disabled={showForm}
                              aria-label={`Editar ${certification.title}`}
                              title="Editar"
                              className="rounded-lg border border-white/10 p-2.5 text-gray-400 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-400 disabled:opacity-40"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              onClick={() =>
                                handleDeleteCertification(certification)
                              }
                              aria-label={`Eliminar ${certification.title}`}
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
              {certifications.map((certification) => (
                <article
                  key={certification.id}
                  className="rounded-2xl border border-white/10 bg-[#111827] p-5"
                >
                  <div className="mb-4 flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/10 bg-cyan-400/5">
                      <Award size={21} className="text-cyan-400" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold leading-snug text-white">
                        {certification.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-400">
                        {certification.institution}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4 flex items-center gap-2 text-xs text-gray-500">
                    <CalendarDays size={14} />
                    Emitida el{" "}
                    {new Date(
                      certification.issueDate,
                    ).toLocaleDateString("es-PE")}
                  </div>

                  <div className="mb-4 border-t border-white/5 pt-3">
                    {certification.credentialUrl ? (
                      <a
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300"
                      >
                        Ver credencial
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <span className="text-xs text-gray-600">
                        Sin enlace de credencial
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedCertification(certification);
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
                        handleDeleteCertification(certification)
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
