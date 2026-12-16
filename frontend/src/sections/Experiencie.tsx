
import {
  BriefcaseBusiness,
  CalendarDays,
} from "lucide-react";

import SectionTitle from "../components/ui/SectionTitle";
import { useExperience } from "../hooks/useExperience";

export default function Experience() {
  const { experiences, loading, error } = useExperience();

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("es-PE", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const sortedExperiences = [...experiences].sort(
    (a, b) => a.positionOrder - b.positionOrder,
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-container"
    >
      <SectionTitle
        id="experience-heading"
        eyebrow="Trayectoria"
        title="Experiencia profesional"
        description="Mi recorrido en desarrollo de software, tecnología y automatización."
      />

      {loading && (
        <div
          role="status"
          aria-live="polite"
          className="space-y-6"
        >
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="animate-pulse rounded-2xl border border-white/10 bg-[#0c1422] p-6"
            >
              <div className="mb-5 h-4 w-40 rounded bg-white/10" />
              <div className="mb-3 h-6 w-64 max-w-full rounded bg-white/10" />
              <div className="mb-5 h-4 w-36 rounded bg-white/10" />
              <div className="h-4 w-full rounded bg-white/10" />
            </div>
          ))}
          <span className="sr-only">
            Cargando experiencias laborales...
          </span>
        </div>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-400/20 bg-red-400/5 px-6 py-8 text-center"
        >
          <p className="font-semibold text-red-400">
            No fue posible cargar la experiencia profesional.
          </p>
          <p className="mt-2 text-sm text-slate-400">{error}</p>
        </div>
      )}

      {!loading && !error && experiences.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-[#0c1422] px-6 py-10 text-center">
          <BriefcaseBusiness
            className="mx-auto mb-4 text-slate-500"
            size={32}
            aria-hidden="true"
          />
          <p className="text-slate-400">
            Próximamente se publicarán mis experiencias profesionales.
          </p>
        </div>
      )}

      {!loading && !error && experiences.length > 0 && (
        <div className="relative ml-2 space-y-8 border-l border-cyan-400/30 pl-6 sm:ml-3 sm:pl-8">
          {sortedExperiences.map((item) => (
            <article
              key={item.id}
              className="relative rounded-2xl border border-white/10 bg-[#0c1422] p-5 transition-colors hover:border-cyan-400/40 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-7 h-4 w-4 rounded-full border-4 border-[#070b14] bg-cyan-400 shadow-lg shadow-cyan-400/30 sm:-left-[41px]"
              />

              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2 text-sm text-cyan-400">
                  <CalendarDays
                    size={17}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">
                    {formatDate(item.startDate)} –{" "}
                    {item.current
                      ? "Actualidad"
                      : item.endDate
                        ? formatDate(item.endDate)
                        : "Sin fecha de finalización"}
                  </span>
                </div>

                {item.current && (
                  <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
                    Actualmente
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                {item.position}
              </h3>

              <p className="mt-2 font-medium text-cyan-300">
                {item.company}
              </p>

              <p className="mt-5 whitespace-pre-line text-sm leading-8 text-slate-400 sm:text-base">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
