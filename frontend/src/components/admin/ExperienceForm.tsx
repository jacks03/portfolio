import { useState, type FormEvent } from "react";

import {
  createExperience,
  updateExperience,
  type CreateExperienceInput,
  type Experience,
} from "../../services/experience.service";

interface ExperienceFormProps {
  experience?: Experience;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function ExperienceForm({
  experience,
  onSuccess,
  onCancel,
}: ExperienceFormProps) {
  const [formData, setFormData] = useState<CreateExperienceInput>(() => ({
    company: experience?.company ?? "",
    position: experience?.position ?? "",
    description: experience?.description ?? "",
    startDate: experience?.startDate ? experience.startDate.slice(0, 10) : "",
    endDate: experience?.endDate ? experience.endDate.slice(0, 10) : null,
    current: experience?.current ?? false,
    positionOrder: experience?.positionOrder ?? 0,
  }));

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const experienceData = {
        ...formData,
        endDate: formData.current ? null : formData.endDate,
      };

      if (experience) {
        await updateExperience(experience.id, experienceData);
      } else {
        await createExperience(experienceData);
      }

      onSuccess();
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "response" in err) {
        const response = err.response as {
          data?: { message?: string };
        };

        setError(
          response.data?.message ||
            "No se pudo guardar la experiencia profesional.",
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
    className="space-y-5 rounded-2xl border border-white/10 bg-[#111827] p-6">
      <div>
        <label
          htmlFor="experience-company"
          className="mb-2 block text-sm font-medium"
        >
          Empresa
        </label>

        <input
          id="experience-company"
          type="text"
          required
          minLength={2}
          maxLength={150}
          value={formData.company}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              company: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="Nombre de la empresa"
        />
      </div>

      <div>
        <label
          htmlFor="experience-position"
          className="mb-2 block text-sm font-medium"
        >
          Cargo o puesto
        </label>

        <input
          id="experience-position"
          type="text"
          required
          minLength={2}
          maxLength={150}
          value={formData.position}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              position: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="Desarrollador Web"
        />
      </div>

      <div>
        <label
          htmlFor="experience-description"
          className="mb-2 block text-sm font-medium"
        >
          Descripción de responsabilidades y logros
        </label>

        <textarea
          id="experience-description"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          value={formData.description}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              description: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="Describe tus responsabilidades, tecnologías utilizadas y logros..."
        />
      </div>

      <div>
        <label
          htmlFor="experience-start-date"
          className="mb-2 block text-sm font-medium"
        >
          Fecha de inicio
        </label>

        <input
          id="experience-start-date"
          type="date"
          required
          value={formData.startDate}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              startDate: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          id="experience-current"
          type="checkbox"
          checked={formData.current}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              current: event.target.checked,
              endDate: event.target.checked ? null : "",
            }))
          }
          className="h-4 w-4 accent-blue-600"
        />

        <label htmlFor="experience-current" className="text-sm font-medium">
          Actualmente trabajo aquí
        </label>
      </div>

      {!formData.current && (
        <div>
          <label
            htmlFor="experience-end-date"
            className="mb-2 block text-sm font-medium"
          >
            Fecha de finalización
          </label>

          <input
            id="experience-end-date"
            type="date"
            required
            min={formData.startDate}
            value={formData.endDate ?? ""}
            onChange={(event) =>
              setFormData((previous) => ({
                ...previous,
                endDate: event.target.value,
              }))
            }
            className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>
      )}

      <div>
        <label
          htmlFor="experience-order"
          className="mb-2 block text-sm font-medium"
        >
          Orden de visualización
        </label>

        <input
          id="experience-order"
          type="number"
          min={0}
          step={1}
          required
          value={formData.positionOrder}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              positionOrder: Number(event.target.value),
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
        />
        <p className="mt-1 text-xs text-gray-400">
          Los valores menores aparecerán primero.
        </p>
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
            : experience
              ? "Actualizar experiencia"
              : "Crear experiencia"}
        </button>
      </div>
    </form>
  );
}
