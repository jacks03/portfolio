import { useState, type FormEvent } from "react";

import {
  createProject,
  updateProject,
  type CreateProjectInput,
  type Project,
} from "../../services/projects.service";

interface ProjectFormProps {
  project?: Project;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function ProjectForm({
  project,
  onSuccess,
  onCancel,
}: ProjectFormProps) {
  const [formData, setFormData] = useState<CreateProjectInput>(() => ({
    title: project?.title ?? "",
    slug: project?.slug ?? "",
    description: project?.description ?? "",
    imageUrl: project?.imageUrl ?? "",
    githubUrl: project?.githubUrl ?? "",
    demoUrl: project?.demoUrl ?? "",
    technologies: project?.technologies ?? [],
    featured: project?.featured ?? false,
    published: project?.published ?? false,
  }));

  const [technology, setTechnology] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTitleChange = (value: string) => {
    setFormData((previous) => ({
      ...previous,
      title: value,
      slug: value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
    }));
  };

  const addTechnology = () => {
    const value = technology.trim();

    if (!value) return;

    if (
      formData.technologies.some(
        (item) => item.toLowerCase() === value.toLowerCase(),
      )
    ) {
      setError("Esta tecnología ya fue agregada.");
      return;
    }

    setFormData((previous) => ({
      ...previous,
      technologies: [...previous.technologies, value],
    }));

    setTechnology("");
    setError("");
  };

  const removeTechnology = (value: string) => {
    setFormData((previous) => ({
      ...previous,
      technologies: previous.technologies.filter((item) => item !== value),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (formData.technologies.length === 0) {
      setError("Agrega al menos una tecnología.");
      return;
    }

    setLoading(true);

    try {
      const projectData = {
        ...formData,
        imageUrl: formData.imageUrl?.trim() || null,
        githubUrl: formData.githubUrl?.trim() || null,
        demoUrl: formData.demoUrl?.trim() || null,
      };

      if (project) {
        await updateProject(project.id, projectData);
      } else {
        await createProject(projectData);
      }

      onSuccess();
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "response" in err) {
        const response = err.response as {
          data?: { message?: string };
        };

        setError(response.data?.message || "No se pudo crear el proyecto.");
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
        <label htmlFor="title" className="mb-2 block text-sm font-medium">
          Título
        </label>

        <input
          id="title"
          type="text"
          required
          minLength={3}
          maxLength={150}
          value={formData.title}
          onChange={(event) => handleTitleChange(event.target.value)}
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="Mi proyecto web"
        />
      </div>

      <div>
        <label htmlFor="slug" className="mb-2 block text-sm font-medium">
          Slug
        </label>

        <input
          id="slug"
          type="text"
          required
          minLength={3}
          maxLength={150}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          value={formData.slug}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              slug: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="mi-proyecto-web"
        />

        <p className="mt-1 text-xs text-gray-500">
          Solo letras minúsculas, números y guiones.
        </p>
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-medium">
          Descripción
        </label>

        <textarea
          id="description"
          required
          minLength={10}
          value={formData.description}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              description: event.target.value,
            }))
          }
          rows={4}
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="Describe tu proyecto..."
        />
      </div>

      <div>
        <label htmlFor="imageUrl" className="mb-2 block text-sm font-medium">
          URL de imagen
        </label>

        <input
          id="imageUrl"
          type="url"
          value={formData.imageUrl ?? ""}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              imageUrl: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="https://ejemplo.com/imagen.png"
        />
      </div>

      <div>
        <label htmlFor="githubUrl" className="mb-2 block text-sm font-medium">
          URL de GitHub
        </label>

        <input
          id="githubUrl"
          type="url"
          value={formData.githubUrl ?? ""}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              githubUrl: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="https://github.com/usuario/proyecto"
        />
      </div>

      <div>
        <label htmlFor="demoUrl" className="mb-2 block text-sm font-medium">
          URL de demostración
        </label>

        <input
          id="demoUrl"
          type="url"
          value={formData.demoUrl ?? ""}
          onChange={(event) =>
            setFormData((previous) => ({
              ...previous,
              demoUrl: event.target.value,
            }))
          }
          className="w-full rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
          placeholder="https://mi-proyecto.com"
        />
      </div>

      <div>
        <label htmlFor="technology" className="mb-2 block text-sm font-medium">
          Tecnologías
        </label>

        <div className="flex gap-2">
          <input
            id="technology"
            type="text"
            value={technology}
            onChange={(event) => setTechnology(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addTechnology();
              }
            }}
            className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#070b14] px-4 py-3 outline-none focus:border-blue-500"
            placeholder="React, TypeScript..."
          />

          <button
            type="button"
            onClick={addTechnology}
            className="rounded-lg bg-blue-600 px-4 py-3 font-medium hover:bg-blue-700"
          >
            Agregar
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {formData.technologies.map((item) => (
            <span
              key={item}
              className="flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-2 text-sm text-blue-300"
            >
              {item}

              <button
                type="button"
                onClick={() => removeTechnology(item)}
                className="text-blue-300 hover:text-red-400"
                aria-label={`Eliminar ${item}`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={formData.featured}
            onChange={(event) =>
              setFormData((previous) => ({
                ...previous,
                featured: event.target.checked,
              }))
            }
            className="h-4 w-4 accent-blue-600"
          />
          Proyecto destacado
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={formData.published}
            onChange={(event) =>
              setFormData((previous) => ({
                ...previous,
                published: event.target.checked,
              }))
            }
            className="h-4 w-4 accent-blue-600"
          />
          Publicar proyecto
        </label>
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
  : project
    ? "Actualizar proyecto"
    : "Crear proyecto"}
        </button>
      </div>
    </form>
  );
}
