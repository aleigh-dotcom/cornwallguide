import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { getSchool, getSchoolsByTown } from "@/lib/data/schools";
import { getNeighborhood } from "@/lib/data/neighborhoods";
import { SectionEyebrow } from "@/components/Cards";
import LeadForm from "@/components/LeadForm";
import { JsonLd, schoolSchema } from "@/lib/seo/schema";

export function generateStaticParams({ params }: { params: { town: string } }) {
  return getSchoolsByTown(params.town).map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { town: string; slug: string } }): Metadata {
  const s = getSchool(params.town, params.slug);
  if (!s) return {};
  return { title: `${s.name} — ${getTown(params.town)?.name} Schools`, description: s.ratingNote };
}

export default function SchoolDetailPage({ params }: { params: { town: string; slug: string } }) {
  const town = getTown(params.town);
  const s = getSchool(params.town, params.slug);
  if (!town || !s) notFound();

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <JsonLd data={schoolSchema(s, town.name)} />
      <span className="eyebrow text-gold">{s.level} · {town.name}</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-4 italic">{s.name}</h1>
      <p className="text-lg text-slate-ash max-w-2xl leading-relaxed mb-10">{s.ratingNote}</p>

      <div className="grid lg:grid-cols-[1fr_0.7fr] gap-12">
        <div className="space-y-10">
          <div>
            <SectionEyebrow>Programs</SectionEyebrow>
            <ul className="text-sm text-navy space-y-1">{s.programs.map((p) => <li key={p}>• {p}</li>)}</ul>
          </div>
          <div>
            <SectionEyebrow>Sports</SectionEyebrow>
            <ul className="flex flex-wrap gap-2">
              {s.sports.map((sp) => (
                <li key={sp} className="text-xs eyebrow border border-navy/15 rounded-full px-3 py-1.5 text-slate-ash">{sp}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionEyebrow>Commute</SectionEyebrow>
            <p className="text-sm text-navy">{s.commuteNote}</p>
          </div>
          <div>
            <SectionEyebrow>What Parents Say</SectionEyebrow>
            <ul className="space-y-3">
              {s.parentNotes.map((note) => (
                <li key={note} className="text-sm text-slate-ash italic font-display border-l-2 border-gold pl-4">"{note}"</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionEyebrow>Nearby Neighborhoods</SectionEyebrow>
            <div className="flex flex-wrap gap-3">
              {s.nearbyNeighborhoodSlugs.map((slug) => {
                const nb = getNeighborhood(town.slug, slug);
                if (!nb) return null;
                return (
                  <Link key={slug} href={`/town/${town.slug}/neighborhoods/${slug}`} className="text-sm text-navy border border-navy/15 rounded-sm px-4 py-2 hover:border-gold hover:text-gold">
                    {nb.name} →
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        <aside>
          <LeadForm compact heading="Questions about this school zone?" subheading="Colin can connect you with the district office and current listings nearby." />
        </aside>
      </div>
    </article>
  );
}
