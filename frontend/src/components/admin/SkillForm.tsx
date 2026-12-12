
import { useState, type FormEvent } from "react";

import {
  createSkill,
  updateSkill,
  type CreateSkillInput,
  type Skill,
} from "../../services/skills.service";

interface SkillFormProps {
  skill?: Skill;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function SkillForm({
  skill,
  onSuccess,
  onCancel,
}: SkillFormProps) {
  const [formData, setFormData] = useState<CreateSkillInput>(() => ({
    name: skill?.name ?? "",
    category: skill?.category ?? "",
    icon: skill?.icon ?? "",
    position: skill?.position ?? 0,
  }));

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    setLoading(true);

    try {
      const skillData = {
        ...formData,
        icon: formData.icon?.trim() || null,
      };

      if (skill) {
        await updateSkill(skill.id, skillData);
      } else {
        await createSkill(skillData);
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
            "No se pudo guardar la habilidad."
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
        <label htmlFor="skill-name" className="mb-2 block text-sm font-medium">
          Nombre
        </label>

        <input
          id="skill-name"
          type="text"
          required
          minLength={2}
          maxLength={100}
          value={formData.name}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              name: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="React"
        />
      </div>

      <div>
        <label htmlFor="skill-category" className="mb-2 block text-sm font-medium">
          Categoría
        </label>

        <input
          id="skill-category"
          type="text"
          required
          minLength={2}
          maxLength={50}
          value={formData.category}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              category: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="Frontend"
        />
      </div>

      <div>
        <label htmlFor="skill-icon" className="mb-2 block text-sm font-medium">
          Icono (opcional)
        </label>

        <input
          id="skill-icon"
          type="text"
          maxLength={255}
          value={formData.icon ?? ""}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              icon: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="Código o nombre del icono"
        />
      </div>

      <div>
        <label htmlFor="skill-position" className="mb-2 block text-sm font-medium">
          Posición
        </label>

        <input
          id="skill-position"
          type="number"
          required
          min={0}
          step={1}
          value={formData.position}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              position: Number(event.target.value),
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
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
            : skill
              ? "Actualizar habilidad"
              : "Crear habilidad"}
        </button>
      </div>
    </form>
  );
}
