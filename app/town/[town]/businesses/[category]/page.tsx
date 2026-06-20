import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { categoryLabels, getBusinessesByCategory, type BusinessCategory } from "@/lib/data/businesses";
import { IndexCard } from "@/components/Cards";

export function generateStaticParams() {
  return Object.keys(categoryLabels).map((category) => ({ category }));
}

export function generateMetadata({ params }: { params: { town: string; category: string } }): Metadata {
  const town = getTown(params.town);
  const label = categoryLabels[params.category as BusinessCategory] ?? "Directory";
  return {
    title: `${label} in ${town?.name ?? "Town"}, NY`,
    description: `${label} in ${town?.name ?? "this town"}, NY.`,
  };
}

export default function BusinessCategoryPage({ params }: { params: { town: string; category: string } }) {
  const town = getTown(params.town);
  const category = params.category as BusinessCategory;
  const label = categoryLabels[category];
  if (!town || !label) notFound();
  const businesses = getBusinessesByCategory(town.slug, category);

  return (
    <section className="max-w-content mx-auto px-6 py-14">
      <span className="eyebrow text-gold">{town.name} Directory</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-10 italic">{label}</h1>
      {businesses.length === 0 ? (
        <p className="text-slate-ash">More {label.toLowerCase()} listings are being added for {town.name}. Check back soon.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {businesses.map((b) => (
            <IndexCard
              key={b.slug}
              title={b.name}
              meta={b.hours}
              description={b.description}
              href={`/town/${town.slug}/businesses/${category}/${b.slug}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
