import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTown, towns } from "@/lib/data/towns";
import { getNeighborhoodsByTown } from "@/lib/data/neighborhoods";
import { getEventsByTown } from "@/lib/data/events";
import { StatStrip, SectionEyebrow, IndexCard } from "@/components/Cards";
import LeadForm from "@/components/LeadForm";
import { formatEventDate } from "@/lib/utils";

export function generateStaticParams() {
  return towns.map((t) => ({ town: t.slug }));
}

export function generateMetadata({ params }: { params: { town: string } }): Metadata {
  const town = getTown(params.town);
  if (!town) return {};
  return {
    title: `${town.name}, NY — Neighborhoods, Schools & Real Estate`,
    description: town.tagline,
  };
}

export default function TownHubPage({ params }: { params: { town: string } }) {
  const town = getTown(params.town);
  if (!town) notFound();

  if (!town.live) {
    return (
      <section className="max-w-content mx-auto px-6 py-24 text-center">
        <span className="eyebrow text-gold">{town.county}</span>
        <h1 className="font-display text-4xl text-navy mt-4 mb-4">{town.name} Guide — Coming Soon</h1>
        <p className="text-slate-ash max-w-md mx-auto mb-8">
          We're building out the full local guide for {town.name}. In the meantime, explore the live Cornwall guide
          or get in touch directly.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/town/cornwall" className="rounded-full bg-navy text-cream px-6 py-3 text-sm font-medium hover:bg-gold hover:text-navy transition-colors">
            View Cornwall Guide
          </Link>
        </div>
      </section>
    );
  }

  const neighborhoods = getNeighborhoodsByTown(town.slug);
  const upcoming = getEventsByTown(town.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-navy/10">
        <div className="max-w-content mx-auto px-6 pt-14 pb-12 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-end">
          <div>
            <span className="eyebrow text-gold">{town.county} · Hudson Valley, NY</span>
            <h1 className="font-display text-5xl text-navy leading-[1.05] mt-4 italic">{town.name}, NY</h1>
            <p className="text-lg text-slate-ash mt-5 max-w-xl leading-relaxed">{town.tagline}</p>
          </div>
          {town.marketSnapshot && (
            <div className="card-index rounded-sm p-6">
              <p className="eyebrow text-slate-ash mb-4">Market Snapshot — {town.marketSnapshot.updated}</p>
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
        </div>
      </section>

      <section className="max-w-content mx-auto px-6 py-16">
        <SectionEyebrow>Neighborhoods</SectionEyebrow>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {neighborhoods.map((n, i) => (
            <IndexCard
              key={n.slug}
              number={String(i + 1).padStart(2, "0")}
              title={n.name}
              meta={n.priceRange}
              description={n.overview}
              href={`/town/${town.slug}/neighborhoods/${n.slug}`}
            />
          ))}
        </div>
      </section>

      <section className="max-w-content mx-auto px-6 py-4">
        <SectionEyebrow>Coming Up</SectionEyebrow>
        <ul className="space-y-3 max-w-2xl">
          {upcoming.map((e) => (
            <li key={e.slug} className="flex items-baseline justify-between border-b border-navy/10 pb-3">
              <p className="text-navy font-medium text-sm">{e.title}</p>
              <span className="eyebrow text-gold whitespace-nowrap ml-4">{formatEventDate(e.date)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-content mx-auto px-6 py-16">
        <LeadForm />
      </section>
    </>
  );
}
