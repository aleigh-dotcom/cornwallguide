import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { getNeighborhood, getNeighborhoodsByTown } from "@/lib/data/neighborhoods";
import { getSchool } from "@/lib/data/schools";
import { SectionEyebrow } from "@/components/Cards";
import LeadForm from "@/components/LeadForm";
import { JsonLd, neighborhoodSchema } from "@/lib/seo/schema";

export function generateStaticParams({ params }: { params: { town: string } }) {
  return getNeighborhoodsByTown(params.town).map((n) => ({ slug: n.slug }));
}

export function generateMetadata({ params }: { params: { town: string; slug: string } }): Metadata {
  const n = getNeighborhood(params.town, params.slug);
  if (!n) return {};
  return {
    title: `${n.name}, ${getTown(params.town)?.name} — Neighborhood Guide`,
    description: n.overview,
  };
}

export default function NeighborhoodDetailPage({ params }: { params: { town: string; slug: string } }) {
  const town = getTown(params.town);
  const n = getNeighborhood(params.town, params.slug);
  if (!town || !n) notFound();

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <JsonLd data={neighborhoodSchema(n, town.name)} />
      <span className="eyebrow text-gold">{town.name} Neighborhood Guide</span>
      <h1 className="font-display text-5xl text-navy mt-3 mb-4 italic">{n.name}</h1>
      <p className="text-lg text-slate-ash max-w-2xl leading-relaxed mb-10">{n.overview}</p>

      <div className="grid lg:grid-cols-[1fr_0.7fr] gap-12">
        <div className="space-y-10">
          <div>
            <SectionEyebrow>Pros &amp; Cons</SectionEyebrow>
            <div className="grid sm:grid-cols-2 gap-6">
              <ul className="space-y-2 text-sm text-navy">
                {n.pros.map((p) => (
                  <li key={p} className="flex gap-2"><span className="text-gold">+</span>{p}</li>
                ))}
              </ul>
              <ul className="space-y-2 text-sm text-slate-ash">
                {n.cons.map((c) => (
                  <li key={c} className="flex gap-2"><span className="text-navy/40">−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <SectionEyebrow>Walkability &amp; Commute</SectionEyebrow>
            <p className="text-sm text-navy mb-2"><strong>Walkability:</strong> {n.walkability}</p>
            <p className="text-sm text-navy"><strong>Commute to NYC:</strong> {n.commuteToNYC}</p>
          </div>

          <div>
            <SectionEyebrow>Local Amenities</SectionEyebrow>
            <ul className="flex flex-wrap gap-2">
              {n.amenities.map((a) => (
                <li key={a} className="text-xs eyebrow border border-navy/15 rounded-full px-3 py-1.5 text-slate-ash">{a}</li>
              ))}
            </ul>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <SectionEyebrow>Nearby Restaurants</SectionEyebrow>
              <ul className="text-sm text-navy space-y-1">
                {n.nearbyRestaurants.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
            <div>
              <SectionEyebrow>Nearby Parks</SectionEyebrow>
              <ul className="text-sm text-navy space-y-1">
                {n.nearbyParks.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>

          <div>
            <SectionEyebrow>School Zone</SectionEyebrow>
            <div className="flex flex-wrap gap-3">
              {n.schoolSlugs.map((slug) => {
                const school = getSchool(town.slug, slug);
                if (!school) return null;
                return (
                  <Link
                    key={slug}
                    href={`/town/${town.slug}/schools/${slug}`}
                    className="text-sm text-navy border border-navy/15 rounded-sm px-4 py-2 hover:border-gold hover:text-gold"
                  >
                    {school.name} →
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <SectionEyebrow>Real Estate Trends</SectionEyebrow>
            <p className="text-sm text-slate-ash leading-relaxed">{n.trends}</p>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="card-index rounded-sm p-6">
            <p className="eyebrow text-slate-ash mb-3">At a Glance</p>
            <dl className="text-sm space-y-2">
              <div className="flex justify-between"><dt className="text-slate-ash">Price Range</dt><dd className="text-navy font-medium">{n.priceRange}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-ash">Home Styles</dt><dd className="text-navy font-medium text-right">{n.homeStyles.join(", ")}</dd></div>
            </dl>
            <div className="rule-gold my-4" />
            <p className="text-sm text-navy italic font-display">"{n.rightFor}"</p>
          </div>
          <LeadForm compact heading={`Curious about ${n.name}?`} subheading="Get current listings and a personalized walkthrough." />
        </aside>
      </div>
    </article>
  );
}
