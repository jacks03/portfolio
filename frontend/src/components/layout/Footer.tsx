
import { Code2, Mail } from "lucide-react";
import { personalInfo } from "../../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070b14] px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <a href="#home" className="flex items-center gap-2">
          <Code2 className="text-cyan-400" />
          <span className="font-bold text-white">
            Kjaris Alfaro
          </span>
        </a>

        <p className="text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Kjaris Alfaro. Todos los derechos reservados.
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400"
        >
          <Mail size={16} />
          Contactar
        </a>
      </div>
    </footer>
  );
}
