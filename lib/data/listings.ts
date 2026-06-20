export type Listing = {
  address: string;
  price: string;
  status: "Active" | "Accepted Offer" | "Coming Soon";
  beds: number;
  baths: number;
  blurb: string;
  image: string;
};

export type RealEstateCategory = {
  slug: string;
  townSlug: string;
  title: string;
  metaDescription: string;
  intro: string;
  listings: Listing[];
};

export const realEstateCategories: RealEstateCategory[] = [
  {
    slug: "homes-for-sale",
    townSlug: "cornwall",
    title: "Homes for Sale in Cornwall, NY",
    metaDescription: "Current homes for sale in Cornwall, NY across every neighborhood, updated regularly by local agent Colin Seitz.",
    intro: "A look at what's currently on and recently off the market across Cornwall's neighborhoods. For a full, real-time search, reach out directly — this page highlights a sample of current activity.",
    listings: [
      {
        address: "105 Jessica Court, Cornwall, NY",
        price: "$950,000",
        status: "Accepted Offer",
        beds: 4,
        baths: 3,
        blurb: "A standout in Cornwall's upper price tier — went under contract quickly, a good benchmark for what move-in-ready homes in this range are commanding.",
        image: "/images/listings/105-jessica-court.jpg",
      },
      {
        address: "31 Paradise Hill Rd, Cornwall, NY",
        price: "Call for pricing",
        status: "Active",
        beds: 3,
        baths: 2,
        blurb: "A representative mid-range Cornwall listing with classic colonial styling.",
        image: "/images/listings/31-paradise-hill.jpg",
      },
    ],
  },
  {
    slug: "luxury-homes",
    townSlug: "cornwall",
    title: "Luxury Homes in Cornwall, NY",
    metaDescription: "Luxury and high-end homes for sale in Cornwall, NY, including waterfront and large-acreage properties.",
    intro: "Cornwall's upper tier centers on Shore Road river views and larger Mountainville parcels. Inventory here is thin — serious buyers should set up alerts rather than wait for broad listing sites to catch up.",
    listings: [
      {
        address: "105 Jessica Court, Cornwall, NY",
        price: "$950,000",
        status: "Accepted Offer",
        beds: 4,
        baths: 3,
        blurb: "Recently went under contract — a useful comp for the upper end of Cornwall's current market.",
        image: "/images/listings/105-jessica-court.jpg",
      },
    ],
  },
  {
    slug: "waterfront-homes",
    townSlug: "cornwall",
    title: "Waterfront Homes in Cornwall, NY",
    metaDescription: "Waterfront and river-view homes for sale in Cornwall, NY along the Hudson River and Beaver Dam Lake.",
    intro: "True Hudson River waterfront in Cornwall is rare and tends to trade quickly. This page also covers Beaver Dam Lake properties for buyers open to a private-lake alternative to the river.",
    listings: [
      {
        address: "117 Lake Shore Drive West, Cornwall, NY",
        price: "Call for pricing",
        status: "Active",
        beds: 3,
        baths: 2,
        blurb: "A waterfront property on Beaver Dam Lake — direct lake access with the community's private beach and clubhouse nearby.",
        image: "/images/listings/117-lake-shore-drive-west.jpg",
      },
    ],
  },
  {
    slug: "new-construction",
    townSlug: "cornwall",
    title: "New Construction Homes in Cornwall, NY",
    metaDescription: "New construction and recently built homes for sale in Cornwall, NY, concentrated in the Mountainville area.",
    intro: "Most of Cornwall's new construction is concentrated in and around Mountainville, where larger parcels have supported recent building. Inventory changes quickly — reach out for the current list of active builds.",
    listings: [],
  },
  {
    slug: "open-houses",
    townSlug: "cornwall",
    title: "Open Houses in Cornwall, NY This Weekend",
    metaDescription: "Upcoming open houses in Cornwall, NY this weekend, updated regularly.",
    intro: "Open house schedules change weekly. Check back or contact Colin directly for the current weekend's list.",
    listings: [],
  },
];

export function getRealEstateCategoriesByTown(townSlug: string): RealEstateCategory[] {
  return realEstateCategories.filter((c) => c.townSlug === townSlug);
}

export function getRealEstateCategory(townSlug: string, slug: string): RealEstateCategory | undefined {
  return realEstateCategories.find((c) => c.townSlug === townSlug && c.slug === slug);
}
