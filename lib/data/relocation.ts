export type RelocationSection = {
  heading: string;
  body: string[];
};

export type RelocationPage = {
  slug: string;
  townSlug: string;
  title: string;
  metaDescription: string;
  sections: RelocationSection[];
};

export const relocationPages: RelocationPage[] = [
  {
    slug: "moving-to-cornwall-ny",
    townSlug: "cornwall",
    title: "Moving to Cornwall, NY",
    metaDescription: "A practical guide to relocating to Cornwall, NY — neighborhoods, commute, schools, and what to expect in your first year.",
    sections: [
      {
        heading: "Why families relocate here",
        body: [
          "Most buyers relocating to Cornwall are leaving NYC or the inner suburbs for more space, a walkable village center, and a commute that's still realistic for an office job a few days a week.",
          "The town's mix of housing — from village cottages to acreage in Mountainville — means the relocation conversation is rarely just 'Cornwall or not,' but which part of Cornwall fits.",
        ],
      },
      {
        heading: "What to expect your first year",
        body: [
          "Winters are real — budget for a snow blower or a plowing contract if you're coming from a building with a super.",
          "Village life centers on a handful of streets; most new residents say it takes about one season of farmers markets and school events to start recognizing people at the coffee shop.",
        ],
      },
      {
        heading: "Getting oriented",
        body: [
          "Start with the neighborhood guides on this site, then cross-reference against your commute pattern using the commute guide — the right neighborhood often comes down to which train station or highway entrance fits your schedule.",
        ],
      },
    ],
  },
  {
    slug: "living-in-cornwall-ny",
    townSlug: "cornwall",
    title: "Living in Cornwall, NY",
    metaDescription: "What day-to-day life looks like in Cornwall, NY — from schools and commute to restaurants and seasonal events.",
    sections: [
      {
        heading: "Day to day",
        body: [
          "Life in Cornwall runs on a slower clock than the city, but it's not remote — Main Street has the coffee shop, the pizza place, and the pharmacy within a few blocks, and Route 9W covers the rest within ten minutes.",
        ],
      },
      {
        heading: "Community and events",
        body: [
          "The town runs a steady calendar of farmers markets, school fundraisers, and seasonal festivals — see the events calendar for what's coming up.",
        ],
      },
    ],
  },
  {
    slug: "pros-and-cons-of-living-in-cornwall",
    townSlug: "cornwall",
    title: "Pros and Cons of Living in Cornwall",
    metaDescription: "An honest look at the tradeoffs of living in Cornwall, NY for buyers comparing Hudson Valley towns.",
    sections: [
      {
        heading: "The case for Cornwall",
        body: [
          "River views and access, a genuine walkable village, proximity to Storm King Art Center and Schunnemunk Mountain, and a commute that's manageable if not effortless.",
        ],
      },
      {
        heading: "The honest tradeoffs",
        body: [
          "Train access isn't direct — most residents drive to Beacon or use the Salisbury Mills park-and-ride, which adds a step compared to towns with their own station.",
          "Property taxes are a real line item to budget for, as they are across most of the Hudson Valley — ask for exact figures on any home you're seriously considering.",
        ],
      },
    ],
  },
  {
    slug: "cornwall-vs-newburgh",
    townSlug: "cornwall",
    title: "Cornwall vs Newburgh",
    metaDescription: "Comparing Cornwall and Newburgh, NY for home buyers weighing commute, schools, and lifestyle.",
    sections: [
      {
        heading: "At a glance",
        body: [
          "Newburgh offers a lower entry price point and a faster-growing waterfront downtown; Cornwall trades some affordability for smaller-town schools and a quieter, more residential feel.",
        ],
      },
      {
        heading: "Who fits where",
        body: [
          "Buyers prioritizing budget and walkable urban revival tend to land in Newburgh's waterfront district; buyers prioritizing schools and a village-and-nature lifestyle tend to land in Cornwall.",
        ],
      },
    ],
  },
  {
    slug: "cornwall-vs-monroe",
    townSlug: "cornwall",
    title: "Cornwall vs Monroe",
    metaDescription: "Comparing Cornwall and Monroe, NY across commute, schools, and home styles.",
    sections: [
      {
        heading: "At a glance",
        body: [
          "Monroe sits closer to the NY State Thruway and Harriman State Park with a more suburban subdivision feel; Cornwall leans more village-and-river.",
        ],
      },
      {
        heading: "Commute comparison",
        body: ["Monroe commuters more often drive to Harriman or Tuxedo for the train; Cornwall commuters more often use Beacon or Salisbury Mills."],
      },
    ],
  },
  {
    slug: "cornwall-vs-warwick",
    townSlug: "cornwall",
    title: "Cornwall vs Warwick",
    metaDescription: "Comparing Cornwall and Warwick, NY for buyers choosing between river-town and farm-country Orange County.",
    sections: [
      {
        heading: "At a glance",
        body: [
          "Warwick leans agricultural and farm-town, with orchards, wineries, and a longer commute; Cornwall leans riverfront and is closer to a train connection.",
        ],
      },
      {
        heading: "Lifestyle difference",
        body: ["If weekend life centered on orchards and wineries appeals more than river views, Warwick is worth a serious look alongside Cornwall."],
      },
    ],
  },
  {
    slug: "best-neighborhoods-in-cornwall",
    townSlug: "cornwall",
    title: "Best Neighborhoods in Cornwall",
    metaDescription: "A breakdown of Cornwall's neighborhoods by lifestyle fit — village walkability, lake life, acreage, and river views.",
    sections: [
      {
        heading: "How to choose",
        body: [
          "Cornwall's neighborhoods split cleanly by priority: walkability (Cornwall-on-Hudson), acreage and privacy (Mountainville), lake lifestyle (Beaver Dam Lake), value (Quaker Mill), historic character (Firthcliffe), and river views (Shore Road).",
        ],
      },
      {
        heading: "Explore each one",
        body: ["See the full neighborhood guides for price ranges, school zones, and commute notes specific to each."],
      },
    ],
  },
  {
    slug: "cost-of-living-in-cornwall",
    townSlug: "cornwall",
    title: "Cost of Living in Cornwall",
    metaDescription: "What it actually costs to live in Cornwall, NY — housing, taxes, and everyday expenses for relocating families.",
    sections: [
      {
        heading: "Housing costs",
        body: ["Median home price sits in the low-$500,000s as of mid-2026, with neighborhood-level swings from the high $300,000s to over $1,000,000 for true waterfront."],
      },
      {
        heading: "Beyond the mortgage",
        body: [
          "Budget for property taxes (ask for the exact figure on any specific home, as school district and village lines affect the rate) and for a commute cost line — whether that's a park-and-ride pass, gas, or a monthly rail ticket.",
        ],
      },
    ],
  },
  {
    slug: "commuting-from-cornwall-to-nyc",
    townSlug: "cornwall",
    title: "Commuting from Cornwall to NYC",
    metaDescription: "How the NYC commute actually works from Cornwall, NY — train options, park-and-ride, and realistic door-to-desk times.",
    sections: [
      {
        heading: "The realistic options",
        body: [
          "Most Cornwall commuters drive about 15–20 minutes to either the Beacon Metro-North station (via the Newburgh-Beacon Bridge) or the Salisbury Mills-Cornwall station on the Metro-North Port Jervis Line, then ride in from there.",
        ],
      },
      {
        heading: "Door-to-desk expectations",
        body: ["Plan on roughly 75–90 minutes door-to-desk to Midtown depending on neighborhood and which station you use — see the interactive commute guide for a neighborhood-specific estimate."],
      },
    ],
  },
];

export function getRelocationPagesByTown(townSlug: string): RelocationPage[] {
  return relocationPages.filter((r) => r.townSlug === townSlug);
}

export function getRelocationPage(townSlug: string, slug: string): RelocationPage | undefined {
  return relocationPages.find((r) => r.townSlug === townSlug && r.slug === slug);
}
