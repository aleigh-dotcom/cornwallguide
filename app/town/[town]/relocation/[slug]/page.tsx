import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { getRelocationPage, getRelocationPagesByTown } from "@/lib/data/relocation";
import { SectionEyebrow } from "@/components/Cards";
import LeadForm from "@/components/LeadForm";

export function generateStaticParams({ params }: { params: { town: string } }) {
  return getRelocationPagesByTown(params.town).map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { town: string; slug: string } }): Metadata {
  const r = getRelocationPage(params.town, params.slug);
  if (!r) return {};
  return { title: r.title, description: r.metaDescription };
}

export default function RelocationDetailPage({ params }: { params: { town: string; slug: string } }) {
  const town = getTown(params.town);
  const r = getRelocationPage(params.town, params.slug);
  if (!town || !r) notFound();
  const others = getRelocationPagesByTown(town.slug).filter((p) => p.slug !== r.slug);

  return (
    <article className="max-w-content mx-auto px-6 py-14 grid lg:grid-cols-[1fr_0.6fr] gap-12">
      <div>
        <span className="eyebrow text-gold">Relocation Hub</span>
        <h1 className="font-display text-4xl text-navy mt-3 mb-8 italic">{r.title}</h1>
        <div className="space-y-8">
          {r.sections.map((s) => (
            <div key={s.heading}>
              <SectionEyebrow>{s.heading}</SectionEyebrow>
              {s.body.map((p, i) => (
                <p key={i} className="text-slate-ash leading-relaxed mb-3">{p}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
      <aside className="space-y-6">
        <LeadForm compact heading="Get a personalized relocation guide" subheading="Tailored to your timeline and priorities." />
        <div>
          <p className="eyebrow text-slate-ash mb-3">More Relocation Guides</p>
          <ul className="space-y-2">
            {others.slice(0, 6).map((o) => (
              <li key={o.slug}>
                <Link href={`/town/${town.slug}/relocation/${o.slug}`} className="text-sm text-navy hover:text-gold">{o.title} →</Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </article>
  );
}
