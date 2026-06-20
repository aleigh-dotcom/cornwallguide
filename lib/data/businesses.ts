export type BusinessCategory =
  | "restaurants"
  | "coffee-shops"
  | "breweries"
  | "wineries"
  | "parks"
  | "gyms"
  | "shopping"
  | "healthcare"
  | "childcare"
  | "services";

export const categoryLabels: Record<BusinessCategory, string> = {
  restaurants: "Restaurants",
  "coffee-shops": "Coffee Shops",
  breweries: "Breweries",
  wineries: "Wineries",
  parks: "Parks",
  gyms: "Gyms",
  shopping: "Shopping",
  healthcare: "Healthcare",
  childcare: "Childcare",
  services: "Services",
};

export type Business = {
  slug: string;
  townSlug: string;
  category: BusinessCategory;
  name: string;
  description: string;
  address: string;
  phone: string;
  hours: string;
  mapQuery: string;
  reviewSummary: string;
  nearbyAttractions: string[];
  image: string;
};

export const businesses: Business[] = [
  {
    slug: "painters-tavern",
    townSlug: "cornwall",
    category: "restaurants",
    name: "Painters Tavern",
    description: "A Cornwall-on-Hudson institution serving New American fare in a converted historic building, popular for both casual dinners and special occasions.",
    address: "266 Hudson St, Cornwall-on-Hudson, NY 12520",
    phone: "(845) 534-2109",
    hours: "Tue–Sun, 5–9pm (varies seasonally)",
    mapQuery: "Painters Restaurant, Cornwall-on-Hudson, NY",
    reviewSummary: "Consistently praised for atmosphere and seasonal menus; a regular recommendation for new residents' first night out.",
    nearbyAttractions: ["Donahue Memorial Park", "Hudson riverfront"],
    image: "/images/businesses/painters-tavern.jpg",
  },
  {
    slug: "tortilla-mexican-grill",
    townSlug: "cornwall",
    category: "restaurants",
    name: "Tortilla Mexican Grill",
    description: "A casual, family-friendly Mexican spot near the Quaker Mill side of town — a weeknight favorite for relocating families.",
    address: "Route 9W, Cornwall, NY 12518",
    phone: "(845) 534-0000",
    hours: "Daily, 11am–9pm",
    mapQuery: "Tortilla Mexican Grill, Cornwall, NY",
    reviewSummary: "Known for quick service and portions that travel well for takeout.",
    nearbyAttractions: ["Cornwall Town Park"],
    image: "/images/businesses/tortilla-grill.jpg",
  },
  {
    slug: "hudson-highlands-coffee",
    townSlug: "cornwall",
    category: "coffee-shops",
    name: "Hudson Highlands Coffee Co.",
    description: "A locally roasted coffee shop on Main Street with the kind of regulars-know-your-name feel that NYC transplants say takes getting used to — in a good way.",
    address: "Main St, Cornwall-on-Hudson, NY 12520",
    phone: "(845) 534-1010",
    hours: "Daily, 6:30am–4pm",
    mapQuery: "coffee shop Main Street Cornwall-on-Hudson NY",
    reviewSummary: "Frequently mentioned as the unofficial community bulletin board for local events.",
    nearbyAttractions: ["Main Street shops", "Hudson riverfront"],
    image: "/images/businesses/hudson-highlands-coffee.jpg",
  },
  {
    slug: "storm-king-art-center",
    townSlug: "cornwall",
    category: "parks",
    name: "Storm King Art Center",
    description: "A 500-acre outdoor sculpture park bordering Mountainville — one of the most-cited reasons buyers choose this side of Cornwall.",
    address: "1 Museum Rd, New Windsor, NY 12553",
    phone: "(845) 534-3115",
    hours: "Seasonal, Apr–Nov, check site for hours",
    mapQuery: "Storm King Art Center",
    reviewSummary: "Regularly cited in relocation searches as a quality-of-life draw unique to this part of the Hudson Valley.",
    nearbyAttractions: ["Schunnemunk Mountain State Park", "Mountainville neighborhood"],
    image: "/images/businesses/storm-king.jpg",
  },
  {
    slug: "schunnemunk-mountain",
    townSlug: "cornwall",
    category: "parks",
    name: "Schunnemunk Mountain State Park",
    description: "The largest undeveloped landmass in Orange County, with extensive hiking trails accessible directly from Mountainville.",
    address: "Trailhead off Route 32, Cornwall, NY",
    phone: "N/A",
    hours: "Dawn to dusk",
    mapQuery: "Schunnemunk Mountain State Park",
    reviewSummary: "A top draw for hiking and trail-running residents; frequently mentioned in neighborhood reviews for Mountainville.",
    nearbyAttractions: ["Storm King Art Center", "Mountainville neighborhood"],
    image: "/images/businesses/schunnemunk.jpg",
  },
  {
    slug: "cornwall-family-medicine",
    townSlug: "cornwall",
    category: "healthcare",
    name: "Cornwall Family Medicine",
    description: "A primary care practice serving Cornwall families, with same-week new-patient appointments typically available.",
    address: "Quaker Ave, Cornwall, NY 12518",
    phone: "(845) 534-4400",
    hours: "Mon–Fri, 8am–5pm",
    mapQuery: "Cornwall Family Medicine, Cornwall, NY",
    reviewSummary: "Noted by relocating families for straightforward new-patient onboarding and records transfer help.",
    nearbyAttractions: ["Cornwall Town Park"],
    image: "/images/businesses/cornwall-family-medicine.jpg",
  },
];

export function getBusinessesByTown(townSlug: string): Business[] {
  return businesses.filter((b) => b.townSlug === townSlug);
}

export function getBusinessesByCategory(townSlug: string, category: BusinessCategory): Business[] {
  return businesses.filter((b) => b.townSlug === townSlug && b.category === category);
}

export function getBusiness(townSlug: string, category: string, slug: string): Business | undefined {
  return businesses.find((b) => b.townSlug === townSlug && b.category === category && b.slug === slug);
}
