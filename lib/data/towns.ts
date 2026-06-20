export type MarketSnapshot = {
  medianPrice: string;
  avgDaysOnMarket: number;
  newListingsLast30: number;
  activeInventory: number;
  updated: string;
};

export type Town = {
  slug: string;
  name: string;
  county: string;
  tagline: string;
  heroImage: string;
  live: boolean; // true = fully built out, false = "coming soon" placeholder
  marketSnapshot?: MarketSnapshot;
  intro?: string;
};

export const towns: Town[] = [
  {
    slug: "cornwall",
    name: "Cornwall",
    county: "Orange County",
    tagline: "Hudson Valley river views, a walkable village center, and one of the easiest commutes to NYC in Orange County.",
    heroImage: "/images/cornwall-hero.jpg",
    live: true,
    intro:
      "Tucked along the west bank of the Hudson at the foot of the Hudson Highlands, Cornwall has become the town NYC commuters mention first when they start looking north. It has a walkable Main Street, a working train connection by way of Beacon and Salisbury Mills, and a mix of neighborhoods that range from riverfront cottages to new construction on quiet cul-de-sacs.",
    marketSnapshot: {
      medianPrice: "$512,000",
      avgDaysOnMarket: 28,
      newListingsLast30: 14,
      activeInventory: 41,
      updated: "June 2026",
    },
  },
  { slug: "new-windsor", name: "New Windsor", county: "Orange County", tagline: "Coming soon.", heroImage: "/images/placeholder-town.jpg", live: false },
  { slug: "monroe", name: "Monroe", county: "Orange County", tagline: "Coming soon.", heroImage: "/images/placeholder-town.jpg", live: false },
  { slug: "warwick", name: "Warwick", county: "Orange County", tagline: "Coming soon.", heroImage: "/images/placeholder-town.jpg", live: false },
  { slug: "washingtonville", name: "Washingtonville", county: "Orange County", tagline: "Coming soon.", heroImage: "/images/placeholder-town.jpg", live: false },
  { slug: "montgomery", name: "Montgomery", county: "Orange County", tagline: "Coming soon.", heroImage: "/images/placeholder-town.jpg", live: false },
  { slug: "goshen", name: "Goshen", county: "Orange County", tagline: "Coming soon.", heroImage: "/images/placeholder-town.jpg", live: false },
  { slug: "chester", name: "Chester", county: "Orange County", tagline: "Coming soon.", heroImage: "/images/placeholder-town.jpg", live: false },
  { slug: "beacon", name: "Beacon", county: "Dutchess County", tagline: "Coming soon.", heroImage: "/images/placeholder-town.jpg", live: false },
  { slug: "fishkill", name: "Fishkill", county: "Dutchess County", tagline: "Coming soon.", heroImage: "/images/placeholder-town.jpg", live: false },
];

export function getTown(slug: string): Town | undefined {
  return towns.find((t) => t.slug === slug);
}

export function getLiveTowns(): Town[] {
  return towns.filter((t) => t.live);
}
