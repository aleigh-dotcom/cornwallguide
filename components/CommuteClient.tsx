"use client";

import { useState } from "react";
import { commuteDestinations } from "@/lib/data/commute";

export default function CommuteClient() {
  const [selected, setSelected] = useState(commuteDestinations[0].slug);
  const dest = commuteDestinations.find((d) => d.slug === selected)!;

  return (
    <div className="grid lg:grid-cols-[0.4fr_0.6fr] gap-8">
      <div className="space-y-2">
        {commuteDestinations.map((d) => (
          <button
            key={d.slug}
            onClick={() => setSelected(d.slug)}
            className={`w-full text-left rounded-sm px-5 py-4 border transition-colors ${
              d.slug === selected ? "bg-navy text-cream border-navy" : "bg-cream border-navy/15 hover:border-gold"
            }`}
          >
            <span className="font-display text-lg">{d.name}</span>
          </button>
        ))}
      </div>
      <div className="card-index rounded-sm p-7">
        <p className="eyebrow text-gold mb-4">{dest.name}</p>
        <dl className="space-y-5">
          <div>
            <dt className="eyebrow text-slate-ash mb-1">Driving</dt>
            <dd className="text-navy text-sm leading-relaxed">{dest.drivingFromVillage}</dd>
          </div>
          <div>
            <dt className="eyebrow text-slate-ash mb-1">Train Option</dt>
            <dd className="text-navy text-sm leading-relaxed">{dest.trainOption}</dd>
          </div>
          <div>
            <dt className="eyebrow text-slate-ash mb-1">Notes</dt>
            <dd className="text-navy text-sm leading-relaxed">{dest.transitNotes}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
