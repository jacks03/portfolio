
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Code2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Terminal,
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login({ email, password });
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            "No se pudo iniciar sesión. Verifica tus credenciales."
        );
      } else {
        setError("Ocurrió un error inesperado. Inténtalo nuevamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#070b14] text-white">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      {/* Developer panel */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-white/10 bg-[#0b1220] p-12 lg:flex xl:p-16">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.035)_1px,transparent_1px)] bg-[size:40px_40px]" />

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
              <Code2 className="h-6 w-6 text-cyan-400" />
            </div>
            <span className="text-lg font-bold tracking-wide">
              KJARIS<span className="text-cyan-400">.DEV</span>
            </span>
          </Link>
        </div>

        <div className="relative z-10 max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-medium text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            DEVELOPER ENVIRONMENT
          </div>

          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
            Bienvenido a tu
            <span className="block text-cyan-400">espacio de trabajo.</span>
          </h1>

          <p className="mt-6 max-w-md leading-7 text-slate-400">
            Gestiona tus proyectos, habilidades, certificaciones y contenido
            de tu portafolio desde un solo lugar.
          </p>

          {/* Terminal decoration */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#070b14]/90 shadow-2xl shadow-black/30">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
              <span className="ml-3 text-xs text-slate-500">
                admin-terminal
              </span>
            </div>

            <div className="space-y-3 p-6 font-mono text-sm">
              <p className="text-slate-500">
                <span className="text-cyan-400">kjaris@portfolio</span>:~$
                ./initialize-admin
              </p>
              <p className="text-green-400">
                ✓ Environment initialized
              </p>
              <p className="text-green-400">
                ✓ Authentication service ready
              </p>
              <p className="text-green-400">
                ✓ Dashboard waiting for access
              </p>
              <p className="pt-2 text-slate-500">
                <span className="text-cyan-400">kjaris@portfolio</span>:~$
                <span className="ml-2 inline-block h-4 w-2 animate-pulse bg-cyan-400 align-middle" />
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs text-slate-500">
          <Terminal className="h-4 w-4" />
          <span>Personal portfolio administration</span>
        </div>
      </section>

      {/* Login form */}
      <section className="relative z-10 flex min-h-screen w-full items-center justify-center px-5 py-12 lg:w-1/2 lg:px-12">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al portafolio
          </Link>

          <div className="mb-9 lg:hidden">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
              <Code2 className="h-6 w-6 text-cyan-400" />
            </div>
            <p className="font-bold tracking-wide">
              KJARIS<span className="text-cyan-400">.DEV</span>
            </p>
          </div>

          <div className="mb-8">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-cyan-400">
              <LockKeyhole className="h-4 w-4" />
              ACCESO ADMINISTRATIVO
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Iniciar sesión
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Ingresa tus credenciales para acceder al panel de administración.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Correo electrónico
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                  placeholder="admin@ejemplo.com"
                  autoComplete="username"
                  required
                  aria-invalid={Boolean(error)}
                  className="w-full rounded-xl border border-white/10 bg-[#0b1220] py-3.5 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Contraseña
              </label>

              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  placeholder="Ingresa tu contraseña"
                  autoComplete="current-password"
                  required
                  aria-invalid={Boolean(error)}
                  className="w-full rounded-xl border border-white/10 bg-[#0b1220] py-3.5 pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={
                    showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-cyan-400"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3.5 font-semibold text-[#070b14] transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#070b14] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#070b14]/30 border-t-[#070b14]" />
                  Verificando acceso...
                </>
              ) : (
                <>
                  <LockKeyhole className="h-4 w-4" />
                  Acceder al panel
                </>
              )}
            </button>
          </form>

          <div className="mt-10 border-t border-white/10 pt-6 text-center">
            <p className="text-xs text-slate-500">
              Área privada · Solo personal autorizado
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
