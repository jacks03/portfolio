
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Code2,
  Layers3,
  Plus,
  Pencil,
  Trash2,
  Tags,
  Hash,
  RefreshCw,
  AlertCircle,
  Sparkles,
} from "lucide-react";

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

  const categories = [...new Set(skills.map((skill) => skill.category))];

  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      <header className="sticky top-0 z-30 border-b border-white/5 bg-[#070b14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link to="/admin/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
              <Code2 size={22} className="text-cyan-400" />
            </div>

            <div>
              <p className="font-bold tracking-wide">
                KJARIS<span className="text-cyan-400">.DEV</span>
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                Panel administrativo
              </p>
            </div>
          </Link>

          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-400"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <section className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              <Layers3 size={15} />
              Gestión de contenido
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Mis habilidades<span className="text-cyan-400">.</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-400">
              Administra tus tecnologías, herramientas y conocimientos
              técnicos para mantener actualizado tu perfil profesional.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedSkill(null);
              setShowForm(true);
            }}
            disabled={showForm}
            className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-[#070b14] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={18} />
            Nueva habilidad
          </button>
        </section>

        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">Total habilidades</span>
              <Code2 size={19} className="text-cyan-400" />
            </div>
            <p className="text-3xl font-bold">{skills.length}</p>
            <p className="mt-1 text-xs text-gray-500">
              Habilidades registradas
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">Categorías</span>
              <Tags size={19} className="text-violet-400" />
            </div>
            <p className="text-3xl font-bold">{categories.length}</p>
            <p className="mt-1 text-xs text-gray-500">
              Grupos de conocimientos
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-5 sm:col-span-2 xl:col-span-1">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-400">Posición máxima</span>
              <Hash size={19} className="text-emerald-400" />
            </div>
            <p className="text-3xl font-bold">
              {skills.length > 0
                ? Math.max(...skills.map((skill) => skill.position))
                : 0}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Última posición registrada
            </p>
          </div>
        </section>

        {showForm && (
          <section className="mb-8 rounded-2xl border border-cyan-400/20 bg-[#0d1422] p-5 sm:p-7">
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                {selectedSkill ? "Editar contenido" : "Nuevo contenido"}
              </p>
              <h2 className="mt-2 text-xl font-bold">
                {selectedSkill ? "Actualizar habilidad" : "Crear habilidad"}
              </h2>
            </div>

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
          </section>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 flex flex-col gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3 text-sm text-red-400">
              <AlertCircle size={19} />
              {error}
            </div>

            <button
              onClick={loadSkills}
              className="flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300"
            >
              <RefreshCw size={15} />
              Reintentar
            </button>
          </div>
        )}

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1422]">
          <div className="flex flex-col gap-3 border-b border-white/5 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="font-bold">Listado de habilidades</h2>
              <p className="mt-1 text-xs text-gray-500">
                Administra tus conocimientos técnicos.
              </p>
            </div>

            <button
              onClick={loadSkills}
              disabled={loading}
              aria-label="Actualizar habilidades"
              className="flex w-fit items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-400 transition hover:border-cyan-400/30 hover:text-cyan-400 disabled:opacity-50"
            >
              <RefreshCw
                size={14}
                className={loading ? "animate-spin" : ""}
              />
              Actualizar
            </button>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center gap-3 px-5 py-16 text-gray-400">
              <RefreshCw size={25} className="animate-spin text-cyan-400" />
              <p className="text-sm">Cargando habilidades...</p>
            </div>
          ) : !error && skills.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Sparkles size={25} className="text-gray-500" />
              </div>

              <h3 className="font-semibold">
                Todavía no hay habilidades
              </h3>

              <p className="mt-2 max-w-sm text-sm text-gray-500">
                Agrega tus primeras habilidades para mostrar tus conocimientos
                técnicos.
              </p>

              <button
                onClick={() => {
                  setSelectedSkill(null);
                  setShowForm(true);
                }}
                className="mt-5 flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-bold text-[#070b14] transition hover:bg-cyan-300"
              >
                <Plus size={16} />
                Crear habilidad
              </button>
            </div>
          ) : !error && (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left">
                  <thead className="border-b border-white/5 bg-white/[0.02] text-xs uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Habilidad</th>
                      <th className="px-6 py-4 font-semibold">Categoría</th>
                      <th className="px-6 py-4 font-semibold">Icono</th>
                      <th className="px-6 py-4 font-semibold">Posición</th>
                      <th className="px-6 py-4 text-right font-semibold">
                        Acciones
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/5">
                    {skills.map((skill) => (
                      <tr
                        key={skill.id}
                        className="transition hover:bg-white/[0.02]"
                      >
                        <td className="px-6 py-5">
                          <p className="font-semibold">{skill.name}</p>
                          <p className="mt-1 text-xs text-gray-500">
                            ID: {skill.id}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          <span className="inline-flex items-center rounded-full border border-violet-400/20 bg-violet-400/5 px-2.5 py-1 text-xs font-medium text-violet-300">
                            {skill.category}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-400">
                          {skill.icon || "—"}
                        </td>

                        <td className="px-6 py-5">
                          <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-2 text-xs font-semibold text-gray-300">
                            {skill.position}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => {
                                setSelectedSkill(skill);
                                setShowForm(true);
                              }}
                              disabled={showForm}
                              aria-label={`Editar ${skill.name}`}
                              className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-2 text-cyan-400 transition hover:bg-cyan-400/15 disabled:opacity-40"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              onClick={() => handleDeleteSkill(skill)}
                              aria-label={`Eliminar ${skill.name}`}
                              className="rounded-lg border border-red-400/20 bg-red-400/5 p-2 text-red-400 transition hover:bg-red-400/15"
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

              <div className="grid gap-3 p-4 md:hidden">
                {skills.map((skill) => (
                  <article
                    key={skill.id}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="break-words font-semibold">
                          {skill.name}
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                          ID: {skill.id}
                        </p>
                      </div>

                      <span className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-400">
                        #{skill.position}
                      </span>
                    </div>

                    <div className="my-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-violet-400/20 bg-violet-400/5 px-2.5 py-1 text-xs text-violet-300">
                        {skill.category}
                      </span>

                      {skill.icon && (
                        <span className="text-xs text-gray-400">
                          {skill.icon}
                        </span>
                      )}
                    </div>

                    <div className="flex justify-end gap-2 border-t border-white/5 pt-3">
                      <button
                        onClick={() => {
                          setSelectedSkill(skill);
                          setShowForm(true);
                        }}
                        disabled={showForm}
                        aria-label={`Editar ${skill.name}`}
                        className="rounded-lg border border-cyan-400/20 p-2 text-cyan-400 disabled:opacity-40"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDeleteSkill(skill)}
                        aria-label={`Eliminar ${skill.name}`}
                        className="rounded-lg border border-red-400/20 p-2 text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>

        <footer className="mt-8 flex flex-col gap-2 border-t border-white/5 pt-5 text-xs text-gray-600 sm:flex-row sm:items-center sm:justify-between">
          <p>KJARIS.DEV · Panel administrativo</p>
          <p>Gestión de habilidades</p>
        </footer>
      </div>
    </main>
  );
}
