
import { Award, GraduationCap } from "lucide-react";
import SectionTitle from "../components/ui/SectionTitle";
import { certifications } from "../data/portfolio";

export default function Certifications() {
  return (
    <section id="certifications" className="section-container">
      <SectionTitle
        eyebrow="Formación"
        title="Certificaciones y títulos"
        description="Mi formación técnica y acreditaciones profesionales."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {certifications.map((item, index) => {
          const Icon = index === 0 ? Award : GraduationCap;

          return (
            <article
              key={item.title}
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
                  {item.period}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
