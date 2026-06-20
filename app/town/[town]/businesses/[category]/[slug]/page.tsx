import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { getBusiness, categoryLabels, type BusinessCategory } from "@/lib/data/businesses";
import { SectionEyebrow } from "@/components/Cards";
import { JsonLd, localBusinessSchema } from "@/lib/seo/schema";

export function generateMetadata({ params }: { params: { town: string; category: string; slug: string } }): Metadata {
  const b = getBusiness(params.town, params.category, params.slug);
  if (!b) return {};
  return { title: `${b.name} — ${getTown(params.town)?.name}, NY`, description: b.description };
}

export default function BusinessDetailPage({ params }: { params: { town: string; category: string; slug: string } }) {
  const town = getTown(params.town);
  const b = getBusiness(params.town, params.category, params.slug);
  if (!town || !b) notFound();
  const label = categoryLabels[params.category as BusinessCategory];

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <JsonLd data={localBusinessSchema(b)} />
      <span className="eyebrow text-gold">{label} · {town.name}</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-4 italic">{b.name}</h1>
      <p className="text-lg text-slate-ash max-w-2xl leading-relaxed mb-10">{b.description}</p>

      <div className="grid lg:grid-cols-[1fr_0.7fr] gap-12">
        <div className="space-y-8">
          <div>
            <SectionEyebrow>Review Summary</SectionEyebrow>
            <p className="text-sm text-slate-ash">{b.reviewSummary}</p>
          </div>
          <div>
            <SectionEyebrow>Nearby Attractions</SectionEyebrow>
            <ul className="flex flex-wrap gap-2">
              {b.nearbyAttractions.map((a) => (
                <li key={a} className="text-xs eyebrow border border-navy/15 rounded-full px-3 py-1.5 text-slate-ash">{a}</li>
              ))}
            </ul>
          </div>
        </div>
        <aside className="card-index rounded-sm p-6 space-y-2 text-sm h-fit">
          <p className="eyebrow text-slate-ash mb-2">Details</p>
          <p className="text-navy">{b.address}</p>
          <p className="text-navy">{b.phone}</p>
          <p className="text-navy">{b.hours}</p>
        </aside>
      </div>
    </article>
  );
}
