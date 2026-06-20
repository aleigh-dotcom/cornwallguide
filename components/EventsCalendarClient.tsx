"use client";

import { useMemo, useState } from "react";
import type { RealEstateEvent } from "@/lib/data/events";
import { formatEventDate } from "@/lib/utils";

const categories = ["All", "Festival", "Farmers Market", "Community", "School", "Fundraiser", "Seasonal"] as const;

export default function EventsCalendarClient({ events }: { events: RealEstateEvent[] }) {
  const [category, setCategory] = useState<string>("All");
  const [familyOnly, setFamilyOnly] = useState(false);
  const [freeOnly, setFreeOnly] = useState(false);

  const filtered = useMemo(() => {
    return events.filter((e) => {
      if (category !== "All" && e.category !== category) return false;
      if (familyOnly && !e.familyFriendly) return false;
      if (freeOnly && !e.free) return false;
      return true;
    });
  }, [events, category, familyOnly, freeOnly]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-8">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`text-xs eyebrow rounded-full px-4 py-2 border transition-colors ${
              category === c ? "bg-navy text-cream border-navy" : "border-navy/15 text-slate-ash hover:border-gold hover:text-gold"
            }`}
          >
            {c}
          </button>
        ))}
        <span className="w-px h-5 bg-navy/15 mx-1" />
        <label className="flex items-center gap-2 text-xs eyebrow text-slate-ash">
          <input type="checkbox" checked={familyOnly} onChange={(e) => setFamilyOnly(e.target.checked)} className="accent-gold" />
          Family Friendly
        </label>
        <label className="flex items-center gap-2 text-xs eyebrow text-slate-ash">
          <input type="checkbox" checked={freeOnly} onChange={(e) => setFreeOnly(e.target.checked)} className="accent-gold" />
          Free Only
        </label>
      </div>

      <div className="space-y-px bg-navy/10 border border-navy/10">
        {filtered.map((e) => (
          <div key={e.slug} className="bg-cream p-5 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <p className="font-display text-lg text-navy">{e.title}</p>
              <p className="text-sm text-slate-ash">{e.location}</p>
            </div>
            <div className="flex items-center gap-3">
              {e.free && <span className="eyebrow text-gold">Free</span>}
              <span className="eyebrow text-navy whitespace-nowrap">{formatEventDate(e.date)}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="bg-cream p-8 text-center text-slate-ash text-sm">No events match those filters right now.</div>
        )}
      </div>
    </div>
  );
}
