import Link from "next/link";

export function IndexCard({
  number,
  title,
  meta,
  description,
  href,
}: {
  number?: string;
  title: string;
  meta?: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="card-index group block rounded-sm p-6 hover:border-gold hover:shadow-[0_2px_0_0_#B08D3E] transition-all"
    >
      <div className="flex items-baseline justify-between mb-3">
        {number && <span className="eyebrow text-gold">{number}</span>}
        {meta && <span className="eyebrow text-slate-ash">{meta}</span>}
      </div>
      <h3 className="font-display text-xl text-navy mb-2 group-hover:text-gold transition-colors">{title}</h3>
      <p className="text-sm text-slate-ash leading-relaxed">{description}</p>
      <span className="mt-4 inline-block text-xs eyebrow text-navy/60 group-hover:text-gold">Read more →</span>
    </Link>
  );
}

export function StatStrip({
  stats,
}: {
  stats: { label: string; value: string }[];
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-navy/10 border border-navy/10 rounded-sm overflow-hidden">
      {stats.map((s) => (
        <div key={s.label} className="bg-cream px-5 py-5">
          <p className="font-mono text-2xl text-navy">{s.value}</p>
          <p className="eyebrow text-slate-ash mt-1">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="eyebrow text-gold">{children}</span>
      <span className="rule-gold flex-1" />
    </div>
  );
}
