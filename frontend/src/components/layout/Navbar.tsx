
import { useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { navigation, personalInfo } from "../../data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#070b14]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2">
          <Code2 className="text-cyan-400" size={28} />
          <span className="text-lg font-bold text-white">
            Kjaris<span className="text-cyan-400">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-400 transition hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href={`mailto:${personalInfo.email}`}
          className="hidden rounded-lg border border-cyan-400/40 px-4 py-2 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950 md:block"
        >
          Contáctame
        </a>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="text-white md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#070b14] px-6 py-5 md:hidden">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3 text-slate-300 hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
