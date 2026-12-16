
import { useEffect, useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { navigation, personalInfo } from "../../data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#070b14]/90 backdrop-blur-xl">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6"
      >
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Kjaris, ir al inicio"
          className="flex items-center gap-2"
        >
          <Code2 className="text-cyan-400" size={28} aria-hidden="true" />

          <span className="text-lg font-bold text-white">
            Kjaris<span className="text-cyan-400">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-400 transition-colors hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href={`mailto:${personalInfo.email}`}
          onClick={closeMenu}
          className="hidden rounded-lg border border-cyan-400/40 px-4 py-2 text-sm font-semibold text-cyan-400 transition-colors hover:bg-cyan-400 hover:text-slate-950 md:block"
        >
          Contáctame
        </a>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((previous) => !previous)}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/5 hover:text-cyan-400 md:hidden"
        >
          {open ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        hidden={!open}
        className="border-t border-white/10 bg-[#070b14] px-5 py-4 sm:px-6 md:hidden"
      >
        <div className="mx-auto max-w-7xl">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="flex min-h-12 items-center border-b border-white/5 py-3 text-sm text-slate-300 transition-colors hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}

          <a
            href={`mailto:${personalInfo.email}`}
            onClick={closeMenu}
            className="mt-4 flex min-h-12 items-center justify-center rounded-lg bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-300"
          >
            Contáctame
          </a>
        </div>
      </div>
    </header>
  );
}
