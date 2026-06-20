import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import CommuteClient from "@/components/CommuteClient";

export function generateMetadata({ params }: { params: { town: string } }): Metadata {
  const town = getTown(params.town);
  return { title: `${town?.name ?? "Town"} Commute Guide`, description: `Driving and train times from ${town?.name ?? "this town"} to Manhattan, West Point, and more.` };
}

export default function CommutePage({ params }: { params: { town: string } }) {
  const town = getTown(params.town);
  if (!town) notFound();

  return (
    <section className="max-w-content mx-auto px-6 py-14">
      <span className="eyebrow text-gold">{town.name} Commute Guide</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-4 italic">Where's the Commute Actually Going?</h1>
      <p className="text-slate-ash max-w-2xl mb-10">Pick a destination to see realistic driving and train options from {town.name}.</p>
      <CommuteClient />
    </section>
  );
}
