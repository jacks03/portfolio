
import { BriefcaseBusiness, CalendarDays } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import { experiences } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section-container">
      <SectionTitle
        eyebrow="Trayectoria"
        title="Experiencia profesional"
        description="Mi recorrido en desarrollo de software, tecnología y automatización."
      />

      <div className="relative ml-3 space-y-8 border-l border-cyan-400/30 pl-8">
        {experiences.map((item) => (
          <article key={item.company} className="relative">
            <span className="absolute -left-[37px] top-2 h-4 w-4 rounded-full border-4 border-[#070b14] bg-cyan-400 shadow-lg shadow-cyan-400/30" />

            <div className="rounded-2xl border border-white/10 bg-[#0c1422] p-6 transition hover:border-cyan-400/40">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm text-cyan-400">
                  <CalendarDays size={16} />
                  {item.period}
                </span>

                <BriefcaseBusiness size={20} className="text-slate-500" />
              </div>

              <h3 className="text-xl font-bold text-white">
                {item.position}
              </h3>

              <p className="mt-2 font-medium text-cyan-300">
                {item.company}
              </p>

              <p className="mt-4 leading-7 text-slate-400">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
