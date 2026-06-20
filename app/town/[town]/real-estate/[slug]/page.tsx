import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { getRealEstateCategory, realEstateCategories } from "@/lib/data/listings";
import { StatStrip, SectionEyebrow } from "@/components/Cards";
import LeadForm from "@/components/LeadForm";

const subnav = [
  { slug: "homes-for-sale", label: "All Homes" },
  { slug: "luxury-homes", label: "Luxury" },
  { slug: "waterfront-homes", label: "Waterfront" },
  { slug: "new-construction", label: "New Construction" },
  { slug: "open-houses", label: "Open Houses" },
];

export function generateStaticParams({ params }: { params: { town: string } }) {
  return realEstateCategories.filter((c) => c.townSlug === params.town).map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { town: string; slug: string } }): Metadata {
  const c = getRealEstateCategory(params.town, params.slug);
  if (!c) return {};
  return { title: c.title, description: c.metaDescription };
}

export default function RealEstateCategoryPage({ params }: { params: { town: string; slug: string } }) {
  const town = getTown(params.town);
  const category = getRealEstateCategory(params.town, params.slug);
  if (!town || !category) notFound();

  return (
    <section className="max-w-content mx-auto px-6 py-14">
      <span className="eyebrow text-gold">{town.name} Real Estate</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-4 italic">{category.title}</h1>
      <p className="text-slate-ash max-w-2xl mb-8">{category.intro}</p>

      <div className="flex flex-wrap gap-2 mb-10">
        {subnav.map((s) => (
          <Link
            key={s.slug}
            href={`/town/${town.slug}/real-estate/${s.slug}`}
            className={`text-xs eyebrow rounded-full px-4 py-2 border transition-colors ${
              s.slug === category.slug ? "bg-navy text-cream border-navy" : "border-navy/15 text-slate-ash hover:border-gold hover:text-gold"
            }`}
          >
            {s.label}
          </Link>
        ))}
      </div>

      {town.marketSnapshot && (
        <div className="mb-12">
          <SectionEyebrow>Current Market Snapshot</SectionEyebrow>
          <StatStrip
            stats={[
              { label: "Median Price", value: town.marketSnapshot.medianPrice },
              { label: "Days on Market", value: String(town.marketSnapshot.avgDaysOnMarket) },
              { label: "New Listings", value: String(town.marketSnapshot.newListingsLast30) },
              { label: "Inventory", value: String(town.marketSnapshot.activeInventory) },
            ]}
          />
        </div>
      )}

      <SectionEyebrow>Featured Listings</SectionEyebrow>
      {category.listings.length === 0 ? (
        <p className="text-slate-ash mb-10">No active listings in this category right now — reach out for the latest off-market activity.</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-5 mb-10">
          {category.listings.map((l) => (
            <div key={l.address} className="card-index rounded-sm p-6">
              <div className="flex items-baseline justify-between mb-2">
                <span className={`eyebrow ${l.status === "Accepted Offer" ? "text-gold" : "text-navy"}`}>{l.status}</span>
                <span className="font-mono text-sm text-navy">{l.price}</span>
              </div>
              <h3 className="font-display text-xl text-navy mb-2">{l.address}</h3>
              <p className="text-xs eyebrow text-slate-ash mb-3">{l.beds} bed · {l.baths} bath</p>
              <p className="text-sm text-slate-ash leading-relaxed">{l.blurb}</p>
            </div>
          ))}
        </div>
      )}

      <LeadForm heading="Want the full, current list?" subheading="This page highlights a sample. Reach out for real-time listings matching your criteria." />
    </section>
  );
}
