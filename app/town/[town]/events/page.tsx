import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { getEventsByTown } from "@/lib/data/events";
import EventsCalendarClient from "@/components/EventsCalendarClient";

export function generateMetadata({ params }: { params: { town: string } }): Metadata {
  const town = getTown(params.town);
  return { title: `${town?.name ?? "Town"} Events Calendar`, description: `Festivals, farmers markets, and community events in ${town?.name ?? "this town"}.` };
}

export default function EventsPage({ params }: { params: { town: string } }) {
  const town = getTown(params.town);
  if (!town) notFound();
  const events = getEventsByTown(town.slug);

  return (
    <section className="max-w-content mx-auto px-6 py-14">
      <span className="eyebrow text-gold">{town.name} Events</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-4 italic">What's Happening in {town.name}</h1>
      <p className="text-slate-ash max-w-2xl mb-10">Filter by category, family-friendliness, or free events.</p>
      <EventsCalendarClient events={events} />
    </section>
  );
}
