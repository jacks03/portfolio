
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function AdminDashboard() {
  const { user, logout } = useAuth();

  const sections = [
    {
      title: "Proyectos",
      description: "Administra los proyectos de tu portafolio.",
      path: "/admin/projects",
      icon: "💻",
    },
    {
      title: "Habilidades",
      description: "Gestiona tus habilidades técnicas.",
      path: "/admin/skills",
      icon: "⚡",
    },
    {
      title: "Certificaciones",
      description: "Administra tus certificaciones.",
      path: "/admin/certifications",
      icon: "🎓",
    },
    {
      title: "Experiencia",
      description: "Gestiona tu experiencia profesional.",
      path: "/admin/experience",
      icon: "💼",
    },
    {
      title: "Mensajes",
      description: "Consulta los mensajes recibidos.",
      path: "/admin/messages",
      icon: "✉️",
    },
  ];

  const handleLogout = () => {
    logout();
    window.location.href = "/admin/login";
  };

  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      <header className="border-b border-white/10 bg-[#111827]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              Panel administrativo
            </h1>

            <p className="mt-1 text-sm text-gray-400">
              Bienvenido, {user?.name}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="rounded-lg border border-white/10 px-4 py-2 text-sm transition hover:bg-white/5"
            >
              Ver portafolio
            </Link>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold transition hover:bg-red-700"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            Administración de contenido
          </h2>

          <p className="mt-2 text-gray-400">
            Selecciona una sección para gestionar el contenido de tu portafolio.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <Link
              key={section.title}
              to={section.path}
              className="group rounded-2xl border border-white/10 bg-[#111827] p-6 transition hover:-translate-y-1 hover:border-blue-500/50 hover:bg-[#172033]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
                {section.icon}
              </div>

              <h3 className="text-lg font-semibold transition group-hover:text-blue-400">
                {section.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                {section.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
