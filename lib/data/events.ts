export type RealEstateEvent = {
  slug: string;
  townSlug: string;
  title: string;
  date: string;
  category: "Festival" | "Farmers Market" | "Community" | "School" | "Fundraiser" | "Seasonal";
  familyFriendly: boolean;
  free: boolean;
  location: string;
  description: string;
};

export const events: RealEstateEvent[] = [
  {
    slug: "cornwall-farmers-market-june",
    townSlug: "cornwall",
    title: "Cornwall Farmers Market",
    date: "2026-06-21",
    category: "Farmers Market",
    familyFriendly: true,
    free: true,
    location: "Main St, Cornwall-on-Hudson",
    description: "Weekly market with Hudson Valley produce, baked goods, and local makers. Runs every Sunday through October.",
  },
  {
    slug: "summer-concert-series-kickoff",
    townSlug: "cornwall",
    title: "Summer Concert Series Kickoff",
    date: "2026-06-27",
    category: "Community",
    familyFriendly: true,
    free: true,
    location: "Donahue Memorial Park",
    description: "Free outdoor concert opening the town's summer series — bring a chair and a picnic.",
  },
  {
    slug: "cornwall-fireworks",
    townSlug: "cornwall",
    title: "Cornwall Independence Day Fireworks",
    date: "2026-07-04",
    category: "Seasonal",
    familyFriendly: true,
    free: true,
    location: "Hudson riverfront, Cornwall-on-Hudson",
    description: "The town's annual fireworks display over the river — arrive early for parking.",
  },
  {
    slug: "back-to-school-fundraiser",
    townSlug: "cornwall",
    title: "Cornwall Schools Back-to-School Fundraiser",
    date: "2026-08-22",
    category: "Fundraiser",
    familyFriendly: true,
    free: false,
    location: "Cornwall Middle School",
    description: "PTA-run fundraiser supporting classroom supplies across the district.",
  },
  {
    slug: "fall-harvest-festival",
    townSlug: "cornwall",
    title: "Fall Harvest Festival",
    date: "2026-10-04",
    category: "Festival",
    familyFriendly: true,
    free: true,
    location: "Cornwall Town Park",
    description: "Hayrides, pumpkin picking, and local vendors — Cornwall's largest fall community event.",
  },
];

export function getEventsByTown(townSlug: string): RealEstateEvent[] {
  return events
    .filter((e) => e.townSlug === townSlug)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}
