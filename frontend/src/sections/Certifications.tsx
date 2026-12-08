
import { Award, GraduationCap } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import { useCertifications } from "../hooks/useCertifications";

export default function Certifications() {
  const { certifications, loading, error } = useCertifications();

  return (
    <section id="certifications" className="section-container">
      <SectionTitle
        eyebrow="Formación"
        title="Certificaciones y títulos"
        description="Mi formación técnica y acreditaciones profesionales."
      />

      {loading && (
        <p className="text-center text-slate-400">
          Cargando certificaciones...
        </p>
      )}

      {error && (
        <p className="text-center text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && certifications.length === 0 && (
        <p className="text-center text-slate-400">
          No hay certificaciones disponibles actualmente.
        </p>
      )}

      {!loading && !error && certifications.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          {certifications.map((item, index) => {
            const Icon = index === 0 ? Award : GraduationCap;

            return (
              <article
                key={item.id}
                className="flex gap-5 rounded-2xl border border-white/10 bg-[#0c1422] p-7"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                  <Icon className="text-cyan-400" size={28} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-cyan-300">
                    {item.institution}
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    {new Date(item.issueDate).toLocaleDateString("es-PE", {
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </p>

                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-sm text-cyan-400 hover:text-cyan-300"
                    >
                      Ver credencial
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
