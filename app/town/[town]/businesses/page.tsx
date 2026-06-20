import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { categoryLabels, getBusinessesByCategory, type BusinessCategory } from "@/lib/data/businesses";
import { SectionEyebrow } from "@/components/Cards";

export function generateMetadata({ params }: { params: { town: string } }): Metadata {
  const town = getTown(params.town);
  return {
    title: `${town?.name ?? "Town"} Local Directory`,
    description: `Restaurants, coffee shops, parks, healthcare, and local services in ${town?.name ?? "this town"}.`,
  };
}

export default function BusinessDirectoryPage({ params }: { params: { town: string } }) {
  const town = getTown(params.town);
  if (!town) notFound();
  const categories = Object.keys(categoryLabels) as BusinessCategory[];

  return (
    <section className="max-w-content mx-auto px-6 py-14">
      <span className="eyebrow text-gold">{town.name} Directory</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-4 italic">Local Business Directory</h1>
      <p className="text-slate-ash max-w-2xl mb-10">Browse {town.name} by category.</p>
      <SectionEyebrow>Categories</SectionEyebrow>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-navy/10 border border-navy/10">
        {categories.map((cat) => {
          const count = getBusinessesByCategory(town.slug, cat).length;
          return (
            <Link key={cat} href={`/town/${town.slug}/businesses/${cat}`} className="bg-cream hover:bg-white p-6 group transition-colors">
              <h3 className="font-display text-lg text-navy group-hover:text-gold transition-colors">{categoryLabels[cat]}</h3>
              <p className="eyebrow text-slate-ash mt-2">{count} listed</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
