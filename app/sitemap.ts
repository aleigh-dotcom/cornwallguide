import type { MetadataRoute } from "next";
import { getLiveTowns } from "@/lib/data/towns";
import { getNeighborhoodsByTown } from "@/lib/data/neighborhoods";
import { getSchoolsByTown } from "@/lib/data/schools";
import { getBusinessesByTown } from "@/lib/data/businesses";
import { getRelocationPagesByTown } from "@/lib/data/relocation";
import { getRealEstateCategoriesByTown } from "@/lib/data/listings";

const BASE = "https://www.cornwallguide.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [{ url: BASE, changeFrequency: "weekly", priority: 1 }];

  for (const town of getLiveTowns()) {
    const base = `${BASE}/town/${town.slug}`;
    entries.push({ url: base, changeFrequency: "weekly", priority: 0.9 });
    entries.push({ url: `${base}/neighborhoods`, changeFrequency: "weekly", priority: 0.8 });
    entries.push({ url: `${base}/schools`, changeFrequency: "monthly", priority: 0.7 });
    entries.push({ url: `${base}/businesses`, changeFrequency: "weekly", priority: 0.7 });
    entries.push({ url: `${base}/events`, changeFrequency: "daily", priority: 0.7 });
    entries.push({ url: `${base}/commute`, changeFrequency: "monthly", priority: 0.6 });
    entries.push({ url: `${base}/assistant`, changeFrequency: "monthly", priority: 0.5 });
    entries.push({ url: `${base}/relocation`, changeFrequency: "monthly", priority: 0.7 });

    for (const n of getNeighborhoodsByTown(town.slug)) {
      entries.push({ url: `${base}/neighborhoods/${n.slug}`, changeFrequency: "weekly", priority: 0.8 });
    }
    for (const s of getSchoolsByTown(town.slug)) {
      entries.push({ url: `${base}/schools/${s.slug}`, changeFrequency: "monthly", priority: 0.6 });
    }
    for (const b of getBusinessesByTown(town.slug)) {
      entries.push({ url: `${base}/businesses/${b.category}/${b.slug}`, changeFrequency: "monthly", priority: 0.5 });
    }
    for (const r of getRelocationPagesByTown(town.slug)) {
      entries.push({ url: `${base}/relocation/${r.slug}`, changeFrequency: "monthly", priority: 0.7 });
    }
    for (const c of getRealEstateCategoriesByTown(town.slug)) {
      entries.push({ url: `${base}/real-estate/${c.slug}`, changeFrequency: "daily", priority: 0.9 });
    }
  }

  return entries;
}
