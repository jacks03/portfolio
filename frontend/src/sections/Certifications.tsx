
import {
  Award,
  GraduationCap,
  ExternalLink,
  CalendarDays,
} from "lucide-react";

import SectionTitle from "../components/ui/SectionTitle";
import { useCertifications } from "../hooks/useCertifications";

export default function Certifications() {
  const { certifications, loading, error } = useCertifications();

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("es-PE", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="section-container"
    >
      <SectionTitle
        id="certifications-heading"
        eyebrow="Formación"
        title="Certificaciones y títulos"
        description="Mi formación técnica y acreditaciones profesionales."
      />

      {loading && (
        <div
          role="status"
          aria-live="polite"
          className="grid gap-5 sm:grid-cols-2"
        >
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="animate-pulse rounded-2xl border border-white/10 bg-[#0c1422] p-6"
            >
              <div className="mb-5 h-12 w-12 rounded-xl bg-white/10" />
              <div className="mb-4 h-5 w-3/4 rounded bg-white/10" />
              <div className="mb-3 h-4 w-1/2 rounded bg-white/10" />
              <div className="h-4 w-1/3 rounded bg-white/10" />
            </div>
          ))}
          <span className="sr-only">Cargando certificaciones...</span>
        </div>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-400/20 bg-red-400/5 px-6 py-8 text-center"
        >
          <p className="font-semibold text-red-400">
            No fue posible cargar las certificaciones.
          </p>
          <p className="mt-2 text-sm text-slate-400">{error}</p>
        </div>
      )}

      {!loading && !error && certifications.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-[#0c1422] px-6 py-10 text-center">
          <Award
            className="mx-auto mb-4 text-slate-500"
            size={32}
            aria-hidden="true"
          />
          <p className="text-slate-400">
            No hay certificaciones disponibles actualmente.
          </p>
        </div>
      )}

      {!loading && !error && certifications.length > 0 && (
        <div className="grid items-stretch gap-5 sm:grid-cols-2">
          {certifications.map((item, index) => {
            const Icon = index === 0 ? Award : GraduationCap;

            return (
              <article
                key={item.id}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#0c1422] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-400/5 sm:p-7"
              >
                <div className="mb-6 flex h-13 w-13 items-center justify-center rounded-xl bg-cyan-400/10">
                  <Icon
                    className="text-cyan-400"
                    size={27}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-lg font-bold leading-relaxed text-white transition-colors group-hover:text-cyan-300 sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-3 font-medium text-cyan-300">
                  {item.institution}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={16} aria-hidden="true" />
                  <time dateTime={item.issueDate}>
                    {formatDate(item.issueDate)}
                  </time>
                </div>

                {item.credentialUrl && (
                  <div className="mt-auto border-t border-white/10 pt-5">
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver credencial de ${item.title}`}
                      className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-cyan-400 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
                    >
                      Ver credencial
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
