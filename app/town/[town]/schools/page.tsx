import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTown } from "@/lib/data/towns";
import { getSchoolsByTown } from "@/lib/data/schools";
import { IndexCard } from "@/components/Cards";

export function generateMetadata({ params }: { params: { town: string } }): Metadata {
  const town = getTown(params.town);
  return {
    title: `${town?.name ?? "Town"} Schools Guide`,
    description: `Schools serving ${town?.name ?? "this town"} — ratings, programs, and what relocating parents ask most.`,
  };
}

export default function SchoolsPage({ params }: { params: { town: string } }) {
  const town = getTown(params.town);
  if (!town) notFound();
  const schools = getSchoolsByTown(town.slug);
  const levels = ["Elementary", "Middle", "High School"] as const;

  return (
    <section className="max-w-content mx-auto px-6 py-14">
      <span className="eyebrow text-gold">{town.name} Schools</span>
      <h1 className="font-display text-4xl text-navy mt-3 mb-4 italic">Schools Serving {town.name}</h1>
      <p className="text-slate-ash max-w-2xl mb-10">
        Most relocating families care about three things first: commute to school, class size, and how easy a
        mid-year transfer will be. Each page below covers all three.
      </p>
      {levels.map((level) => {
        const group = schools.filter((s) => s.level === level);
        if (!group.length) return null;
        return (
          <div key={level} className="mb-10">
            <p className="eyebrow text-slate-ash mb-4">{level}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {group.map((s) => (
                <IndexCard
                  key={s.slug}
                  title={s.name}
                  meta={s.enrollment}
                  description={s.ratingNote}
                  href={`/town/${town.slug}/schools/${s.slug}`}
                />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
