import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { getRelocationPagesByTown } from "@/lib/data/relocation";
import { IndexCard } from "@/components/Cards";

export function generateMetadata({ params }: { params: { town: string } }): Metadata {
  const town = getTown(params.town);
  return { title: `${town?.name ?? "Town"} Relocation Hub`, description: `Everything you need to know about relocating to ${town?.name ?? "this town"}, NY.` };
}

export default function RelocationIndexPage({ params }: { params: { town: string } }) {
  const town = getTown(params.town);
  if (!town) notFound();
  const pages = getRelocationPagesByTown(town.slug);

  return (
    <section className="max-w-content mx-auto px-6 py-14">
      <span className="eyebrow text-gold">Relocation Hub</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-10 italic">Relocating to {town.name}</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {pages.map((p) => (
          <IndexCard key={p.slug} title={p.title} description={p.metaDescription} href={`/town/${town.slug}/relocation/${p.slug}`} />
        ))}
      </div>
    </section>
  );
}
