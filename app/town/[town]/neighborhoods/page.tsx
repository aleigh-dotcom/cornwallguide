import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { getNeighborhoodsByTown } from "@/lib/data/neighborhoods";
import { IndexCard, SectionEyebrow } from "@/components/Cards";
import LeadForm from "@/components/LeadForm";

export function generateMetadata({ params }: { params: { town: string } }): Metadata {
  const town = getTown(params.town);
  return {
    title: `${town?.name ?? "Town"} Neighborhoods Guide`,
    description: `Compare every neighborhood in ${town?.name ?? "this town"} — price ranges, commute, schools, and lifestyle fit.`,
  };
}

export default function NeighborhoodsPage({ params }: { params: { town: string } }) {
  const town = getTown(params.town);
  if (!town) notFound();
  const neighborhoods = getNeighborhoodsByTown(town.slug);

  return (
    <section className="max-w-content mx-auto px-6 py-14">
      <span className="eyebrow text-gold">{town.name} Neighborhoods</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-4 italic">Is This Neighborhood Right for You?</h1>
      <p className="text-slate-ash max-w-2xl mb-10">
        {town.name} splits into a handful of distinct pockets — each with its own price range, commute pattern,
        and lifestyle fit. Start here, then go deep on the one or two that fit your priorities.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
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
      <SectionEyebrow>Not Sure Where to Start?</SectionEyebrow>
      <LeadForm
        heading="Tell us what matters most"
        subheading="Walkability, schools, lot size, budget — Colin will point you to the right neighborhood."
      />
    </section>
  );
}
