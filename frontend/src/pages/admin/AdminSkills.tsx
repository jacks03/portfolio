
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import SkillForm from "../../components/admin/SkillForm";

import {
  getAllSkills,
  deleteSkill,
  type Skill,
} from "../../services/skills.service";

export default function AdminSkills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const loadSkills = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllSkills();
      setSkills(response.data);
    } catch {
      setError("No se pudieron cargar las habilidades.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteSkill = async (skill: Skill) => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar la habilidad "${skill.name}"? Esta acción no se puede deshacer.`,
    );

    if (!confirmed) return;

    try {
      await deleteSkill(skill.id);
      await loadSkills();
    } catch {
      setError("No se pudo eliminar la habilidad.");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadSkills();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadSkills]);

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

            <h1 className="text-3xl font-bold">Gestión de habilidades</h1>

            <p className="mt-2 text-gray-400">
              Administra las habilidades técnicas de tu portafolio.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedSkill(null);
              setShowForm(true);
            }}
            disabled={showForm}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700 disabled:opacity-50"
          >
            Nueva habilidad
          </button>
        </header>

        {showForm && (
          <div className="mb-8">
            <SkillForm
              key={selectedSkill?.id ?? "new-skill"}
              skill={selectedSkill ?? undefined}
              onSuccess={() => {
                setShowForm(false);
                setSelectedSkill(null);
                loadSkills();
              }}
              onCancel={() => {
                setShowForm(false);
                setSelectedSkill(null);
              }}
            />
          </div>
        )}

        {loading && (
          <p className="text-gray-400">Cargando habilidades...</p>
        )}

        {error && (
          <p role="alert" className="text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && skills.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-[#111827] p-8 text-center">
            <p className="text-gray-400">
              Todavía no hay habilidades registradas.
            </p>
          </div>
        )}

        {!loading && !error && skills.length > 0 && (
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#111827]">
            <table className="w-full text-left">
              <thead className="border-b border-white/10 text-sm text-gray-400">
                <tr>
                  <th className="px-6 py-4">Nombre</th>
                  <th className="px-6 py-4">Categoría</th>
                  <th className="px-6 py-4">Icono</th>
                  <th className="px-6 py-4">Posición</th>
                  <th className="px-6 py-4">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {skills.map((skill) => (
                  <tr
                    key={skill.id}
                    className="border-b border-white/5 last:border-0"
                  >
                    <td className="px-6 py-4 font-medium">
                      {skill.name}
                    </td>

                    <td className="px-6 py-4 text-gray-400">
                      {skill.category}
                    </td>

                    <td className="px-6 py-4 text-gray-400">
                      {skill.icon || "—"}
                    </td>

                    <td className="px-6 py-4">
                      {skill.position}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedSkill(skill);
                            setShowForm(true);
                          }}
                          className="rounded-lg bg-blue-600/10 px-4 py-2 text-sm font-medium text-blue-400 transition hover:bg-blue-600/20"
                        >
                          Editar
                        </button>

                        <button
                          onClick={() => handleDeleteSkill(skill)}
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
