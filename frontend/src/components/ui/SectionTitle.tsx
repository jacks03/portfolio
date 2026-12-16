
interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  id,
}: SectionTitleProps) {
  return (
    <div className="mb-12">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
        {eyebrow}
      </p>

      <h2
        id={id}
        className="text-3xl font-bold tracking-tight text-white md:text-4xl"
      >
        {title}
        <span className="text-cyan-400">.</span>
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}
