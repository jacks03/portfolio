
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Mail,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

const sections = [
  {
    title: "Proyectos",
    description: "Administra y actualiza los proyectos de tu portafolio.",
    path: "/admin/projects",
    icon: FolderKanban,
    label: "Contenido",
  },
  {
    title: "Habilidades",
    description: "Organiza tus tecnologías y habilidades técnicas.",
    path: "/admin/skills",
    icon: Zap,
    label: "Tecnologías",
  },
  {
    title: "Certificaciones",
    description: "Gestiona tus certificados y logros académicos.",
    path: "/admin/certifications",
    icon: GraduationCap,
    label: "Formación",
  },
  {
    title: "Experiencia",
    description: "Mantén actualizada tu trayectoria profesional.",
    path: "/admin/experience",
    icon: BriefcaseBusiness,
    label: "Trayectoria",
  },
  {
    title: "Mensajes",
    description: "Consulta los mensajes enviados desde el formulario.",
    path: "/admin/messages",
    icon: Mail,
    label: "Contacto",
  },
];

export default function AdminDashboard() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = "/admin/login";
  };

  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-72 shrink-0 flex-col border-r border-white/10 bg-[#0b1220] lg:flex">
          <div className="border-b border-white/10 p-7">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
                <Code2 className="h-6 w-6 text-cyan-400" />
              </div>

              <div>
                <p className="font-bold tracking-wide">
                  KJARIS<span className="text-cyan-400">.DEV</span>
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Administration
                </p>
              </div>
            </Link>
          </div>

          <nav className="flex-1 p-5">
            <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Workspace
            </p>

            <div className="space-y-2">
              <Link
                to="/admin/dashboard"
                className="flex items-center gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm font-medium text-cyan-300"
              >
                <LayoutDashboard className="h-5 w-5" />
                Dashboard
              </Link>

              {sections.map((section) => {
                const Icon = section.icon;

                return (
                  <Link
                    key={section.title}
                    to={section.path}
                    className="group flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white"
                  >
                    <Icon className="h-5 w-5 transition group-hover:text-cyan-400" />
                    {section.title}
                    <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="border-t border-white/10 p-5">
            <div className="mb-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/10 font-bold text-cyan-400">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">
                  {user?.name || "Administrador"}
                </p>
                <p className="text-xs text-slate-500">Administrador</p>
              </div>

              <ShieldCheck className="h-4 w-4 text-green-400" />
            </div>

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <LogOut className="h-5 w-5" />
              Cerrar sesión
            </button>
          </div>
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          {/* Topbar */}
          <header className="flex items-center justify-between border-b border-white/10 bg-[#0b1220]/80 px-5 py-5 backdrop-blur-xl sm:px-8 lg:px-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-400">
                Workspace / Overview
              </p>
              <h1 className="mt-1 text-xl font-bold sm:text-2xl">
                Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-400 sm:inline-flex"
              >
                Ver portafolio
                <ExternalLink className="h-4 w-4" />
              </Link>

              <button
                onClick={handleLogout}
                aria-label="Cerrar sesión"
                title="Cerrar sesión"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:border-red-400/30 hover:text-red-400 lg:hidden"
              >
                <LogOut className="h-5 w-5" />
              </button>

              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 font-semibold text-cyan-400">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            {/* Welcome section */}
            <section className="relative mb-10 overflow-hidden rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-[#102033] via-[#0c1728] to-[#0b1220] p-6 sm:p-9">
              <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-[90px]" />

              <div className="relative z-10 max-w-2xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1.5 text-xs font-medium text-green-400">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Sesión administrativa activa
                </div>

                <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
                  ¡Bienvenido,{" "}
                  <span className="text-cyan-400">
                    {user?.name || "Administrador"}
                  </span>
                  !
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                  Este es tu centro de control. Desde aquí puedes gestionar
                  y mantener actualizado todo el contenido de tu portafolio.
                </p>
              </div>

              <Code2 className="pointer-events-none absolute -bottom-8 -right-5 hidden h-48 w-48 rotate-12 text-cyan-400/[0.06] sm:block" />
            </section>

            {/* Section heading */}
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
                  Management
                </p>
                <h2 className="mt-2 text-xl font-bold sm:text-2xl">
                  Administración de contenido
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Selecciona un módulo para comenzar a gestionar tu portafolio.
                </p>
              </div>

              <span className="text-xs text-slate-500">
                {sections.length} módulos disponibles
              </span>
            </div>

            {/* Module cards */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {sections.map((section) => {
                const Icon = section.icon;

                return (
                  <Link
                    key={section.title}
                    to={section.path}
                    className="group relative flex min-h-52 flex-col rounded-2xl border border-white/10 bg-[#0b1220] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-[#101c2d] hover:shadow-xl hover:shadow-cyan-950/20"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/10 text-cyan-400 transition group-hover:border-cyan-400/30 group-hover:bg-cyan-400/15">
                        <Icon className="h-6 w-6" />
                      </div>

                      <ArrowUpRight className="h-5 w-5 text-slate-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400" />
                    </div>

                    <span className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      {section.label}
                    </span>

                    <h3 className="text-lg font-semibold transition group-hover:text-cyan-400">
                      {section.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {section.description}
                    </p>
                  </Link>
                );
              })}
            </section>

            {/* Footer */}
            <footer className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <p>
                © {new Date().getFullYear()} Kjaris.dev · Panel administrativo
              </p>

              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-green-400" />
                Área privada y protegida
              </div>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}
