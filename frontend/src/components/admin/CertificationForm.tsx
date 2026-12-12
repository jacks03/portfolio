
import { useState, type FormEvent } from "react";

import {
  createCertification,
  updateCertification,
  type CreateCertificationInput,
  type Certification,
} from "../../services/certifications.service";

interface CertificationFormProps {
  certification?: Certification;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function CertificationForm({
  certification,
  onSuccess,
  onCancel,
}: CertificationFormProps) {
  const [formData, setFormData] = useState<CreateCertificationInput>(() => ({
    title: certification?.title ?? "",
    institution: certification?.institution ?? "",
    issueDate: certification?.issueDate
      ? certification.issueDate.slice(0, 10)
      : "",
    credentialUrl: certification?.credentialUrl ?? "",
    imageUrl: certification?.imageUrl ?? "",
  }));

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const certificationData = {
        ...formData,
        credentialUrl: formData.credentialUrl?.trim() || null,
        imageUrl: formData.imageUrl?.trim() || null,
      };

      if (certification) {
        await updateCertification(certification.id, certificationData);
      } else {
        await createCertification(certificationData);
      }

      onSuccess();
    } catch (err: unknown) {
      if (
        typeof err === "object" &&
        err !== null &&
        "response" in err
      ) {
        const response = err.response as {
          data?: { message?: string };
        };

        setError(
          response.data?.message ||
            "No se pudo guardar la certificación."
        );
      } else {
        setError("Ocurrió un error inesperado.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-white/10 bg-[#111827] p-6"
    >
      <div>
        <label
          htmlFor="certification-title"
          className="mb-2 block text-sm font-medium"
        >
          Nombre de la certificación
        </label>

        <input
          id="certification-title"
          type="text"
          required
          minLength={2}
          maxLength={200}
          value={formData.title}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              title: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="Certificación Profesional en Desarrollo Web"
        />
      </div>

      <div>
        <label
          htmlFor="certification-institution"
          className="mb-2 block text-sm font-medium"
        >
          Institución
        </label>

        <input
          id="certification-institution"
          type="text"
          required
          minLength={2}
          maxLength={150}
          value={formData.institution}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              institution: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="Platzi Academy"
        />
      </div>

      <div>
        <label
          htmlFor="certification-date"
          className="mb-2 block text-sm font-medium"
        >
          Fecha de emisión
        </label>

        <input
          id="certification-date"
          type="date"
          required
          value={formData.issueDate}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              issueDate: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
        />
      </div>

      <div>
        <label
          htmlFor="certification-credential"
          className="mb-2 block text-sm font-medium"
        >
          URL de la credencial (opcional)
        </label>

        <input
          id="certification-credential"
          type="url"
          value={formData.credentialUrl ?? ""}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              credentialUrl: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="https://example.com/credential"
        />
      </div>

      <div>
        <label
          htmlFor="certification-image"
          className="mb-2 block text-sm font-medium"
        >
          URL de la imagen (opcional)
        </label>

        <input
          id="certification-image"
          type="url"
          value={formData.imageUrl ?? ""}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              imageUrl: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="https://example.com/certificate.jpg"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
        >
          {error}
        </p>
      )}

      <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-lg border border-white/10 px-5 py-3 text-sm hover:bg-white/5 disabled:opacity-50"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold hover:bg-blue-700 disabled:opacity-50"
        >
          {loading
            ? "Guardando..."
            : certification
              ? "Actualizar certificación"
              : "Crear certificación"}
        </button>
      </div>
    </form>
  );
}
