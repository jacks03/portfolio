
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
              Gestión de certificaciones
            </h1>

            <p className="mt-2 text-gray-400">
              Administra las certificaciones de tu portafolio.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedCertification(null);
              setShowForm(true);
            }}
            disabled={showForm}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700 disabled:opacity-50"
          >
            Nueva certificación
          </button>
        </header>

        {showForm && (
          <div className="mb-8">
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
          </div>
        )}

        {loading && (
          <p className="text-gray-400">
            Cargando certificaciones...
          </p>
        )}

        {error && (
          <p role="alert" className="text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && certifications.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-[#111827] p-8 text-center">
            <p className="text-gray-400">
              Todavía no hay certificaciones registradas.
            </p>
          </div>
        )}

        {!loading && !error && certifications.length > 0 && (
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#111827]">
            <table className="w-full text-left">
              <thead className="border-b border-white/10 text-sm text-gray-400">
                <tr>
                  <th className="px-6 py-4">Certificación</th>
                  <th className="px-6 py-4">Institución</th>
                  <th className="px-6 py-4">Fecha de emisión</th>
                  <th className="px-6 py-4">Credencial</th>
                  <th className="px-6 py-4">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {certifications.map((certification) => (
                  <tr
                    key={certification.id}
                    className="border-b border-white/5 last:border-0"
                  >
                    <td className="px-6 py-4 font-medium">
                      {certification.title}
                    </td>

                    <td className="px-6 py-4 text-gray-400">
                      {certification.institution}
                    </td>

                    <td className="px-6 py-4 text-gray-400">
                      {new Date(
                        certification.issueDate,
                      ).toLocaleDateString("es-PE")}
                    </td>

                    <td className="px-6 py-4">
                      {certification.credentialUrl ? (
                        <a
                          href={certification.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300"
                        >
                          Ver credencial
                        </a>
                      ) : (
                        <span className="text-gray-500">No disponible</span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedCertification(certification);
                            setShowForm(true);
                          }}
                          className="rounded-lg bg-blue-600/10 px-4 py-2 text-sm font-medium text-blue-400 transition hover:bg-blue-600/20"
                        >
                          Editar
                        </button>

                        <button
                          onClick={() =>
                            handleDeleteCertification(certification)
                          }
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
