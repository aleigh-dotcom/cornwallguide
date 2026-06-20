import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import AssistantClient from "@/components/AssistantClient";

export function generateMetadata({ params }: { params: { town: string } }): Metadata {
  const town = getTown(params.town);
  return { title: `Ask the ${town?.name ?? "Town"} Assistant`, description: `A local AI assistant trained on the ${town?.name ?? "town"} guide.` };
}

export default function AssistantPage({ params }: { params: { town: string } }) {
  const town = getTown(params.town);
  if (!town) notFound();

  return (
    <section className="max-w-content mx-auto px-6 py-14 max-w-2xl">
      <span className="eyebrow text-gold">{town.name} Assistant</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-4 italic">Ask Anything About {town.name}</h1>
      <p className="text-slate-ash mb-10">
        This assistant searches the {town.name} Guide first — neighborhoods, schools, restaurants, and commute data —
        before answering. For anything about buying or selling, it'll point you to Colin directly.
      </p>
      <AssistantClient />
    </section>
  );
}
