export type Neighborhood = {
  slug: string;
  townSlug: string;
  name: string;
  overview: string;
  priceRange: string;
  homeStyles: string[];
  pros: string[];
  cons: string[];
  walkability: string;
  commuteToNYC: string;
  amenities: string[];
  nearbyRestaurants: string[];
  nearbyParks: string[];
  schoolSlugs: string[];
  trends: string;
  rightFor: string;
  image: string;
  mapQuery: string;
};

export const neighborhoods: Neighborhood[] = [
  {
    slug: "quaker-mill",
    townSlug: "cornwall",
    name: "Quaker Mill",
    overview:
      "A quiet, established neighborhood of mid-century ranches and colonials on the west side of town, popular with families who want a short drive to schools and Route 9W without giving up a wooded, residential feel.",
    priceRange: "$425,000 – $625,000",
    homeStyles: ["Ranch", "Split-level", "Colonial"],
    pros: ["Larger, flatter lots than most of Cornwall", "Quiet, low-traffic streets", "Close to Cornwall Middle School"],
    cons: ["Fewer sidewalks, more car-dependent", "Limited walk-to dining or shopping"],
    walkability: "Car-recommended — most errands are a 5–8 minute drive.",
    commuteToNYC: "About 75–85 minutes door-to-desk via Beacon or Salisbury Mills park-and-ride to Grand Central.",
    amenities: ["Cornwall Town Park nearby", "Quick access to Route 9W and the Newburgh-Beacon corridor"],
    nearbyRestaurants: ["Tortilla Mexican Grill", "Andriano's Pizza"],
    nearbyParks: ["Cornwall Town Park", "Donahue Memorial Park"],
    schoolSlugs: ["cornwall-middle-school", "lee-road-elementary"],
    trends: "Steady, moderate appreciation — this pocket tends to move slightly slower than riverfront areas, which keeps it a relative value.",
    rightFor: "Families who want more land and a quieter street over walk-to-village convenience.",
    image: "/images/neighborhoods/quaker-mill.jpg",
    mapQuery: "Quaker Mill, Cornwall, NY",
  },
  {
    slug: "firthcliffe",
    townSlug: "cornwall",
    name: "Firthcliffe",
    overview:
      "A historic hillside neighborhood with narrow streets, older homes with character, and some of the best long-range Hudson Highlands views in town. A favorite for buyers who want charm over a blank-slate renovation.",
    priceRange: "$385,000 – $560,000",
    homeStyles: ["Victorian", "Bungalow", "Cape Cod"],
    pros: ["Distinct historic character", "Elevated lots with view potential", "Strong sense of community identity"],
    cons: ["Older housing stock often needs updating", "Steeper streets and limited off-street parking in spots"],
    walkability: "Moderately walkable — a 10–15 minute walk to parts of Cornwall-on-Hudson's village amenities.",
    commuteToNYC: "About 80 minutes door-to-desk via Beacon train station.",
    amenities: ["Walking distance to the Hudson Highlands Nature Museum", "Close to Donahue Memorial Park"],
    nearbyRestaurants: ["Painters Tavern", "Cornwall Yacht Club (members)"],
    nearbyParks: ["Donahue Memorial Park", "Hudson Highlands Nature Museum grounds"],
    schoolSlugs: ["cornwall-on-hudson-elementary"],
    trends: "Renovated homes in Firthcliffe have outpaced the town average over the past few years as buyers compete for character and views.",
    rightFor: "Buyers who want a historic feel and are comfortable with some renovation.",
    image: "/images/neighborhoods/firthcliffe.jpg",
    mapQuery: "Firthcliffe, Cornwall, NY",
  },
  {
    slug: "mountainville",
    townSlug: "cornwall",
    name: "Mountainville",
    overview:
      "A spacious, wooded section of Cornwall bordering Storm King State Park and Schunnemunk Mountain, known for larger properties, newer construction, and privacy.",
    priceRange: "$525,000 – $850,000+",
    homeStyles: ["Colonial", "Contemporary", "New construction"],
    pros: ["Largest average lot sizes in Cornwall", "Bordered by protected parkland", "Strong newer-construction inventory"],
    cons: ["Furthest from the village center and train", "Higher price point than most of town"],
    walkability: "Car-dependent — this is a drive-everywhere neighborhood by design.",
    commuteToNYC: "About 90 minutes door-to-desk; closer to the NY State Thruway for drivers.",
    amenities: ["Storm King Art Center nearby", "Direct access to Schunnemunk Mountain trailheads"],
    nearbyRestaurants: ["Maria's Bistro Mexicano", "Plates Restaurant"],
    nearbyParks: ["Schunnemunk Mountain State Park", "Storm King State Park"],
    schoolSlugs: ["cornwall-middle-school", "willow-avenue-elementary"],
    trends: "Among the strongest-appreciating pockets in Cornwall, driven by new construction and demand for larger lots.",
    rightFor: "Buyers prioritizing privacy, acreage, and proximity to Storm King and hiking trails over walkability.",
    image: "/images/neighborhoods/mountainville.jpg",
    mapQuery: "Mountainville, Cornwall, NY",
  },
  {
    slug: "cornwall-on-hudson",
    townSlug: "cornwall",
    name: "Cornwall-on-Hudson",
    overview:
      "The walkable village heart of the area — a separate incorporated village within the Town of Cornwall, with Main Street shops, the riverfront, and the most foot-traffic-friendly streets in the guide.",
    priceRange: "$475,000 – $725,000",
    homeStyles: ["Victorian", "Colonial", "Cottage"],
    pros: ["Walk to Main Street shops, cafes, and the river", "Strong village identity and community events", "Train access via Beacon ferry/shuttle connections"],
    cons: ["Smaller lots", "Limited driveway/garage parking on older streets"],
    walkability: "Highly walkable — many homes are a 5-minute walk from Main Street.",
    commuteToNYC: "About 80 minutes door-to-desk; shuttle connections to the Beacon train make car-free commuting realistic for some residents.",
    amenities: ["Main Street shops and cafes", "Hudson riverfront access", "Cornwall Yacht Club"],
    nearbyRestaurants: ["Painters Tavern", "The Acropolis Diner", "Cornwall Farmers Market (seasonal)"],
    nearbyParks: ["Donahue Memorial Park", "Foundry Dock Park (Cold Spring, short drive)"],
    schoolSlugs: ["cornwall-on-hudson-elementary"],
    trends: "Consistently the highest price-per-square-foot in Cornwall due to walkability and river proximity.",
    rightFor: "Buyers who want a walk-everywhere village lifestyle without leaving Cornwall.",
    image: "/images/neighborhoods/cornwall-on-hudson.jpg",
    mapQuery: "Cornwall-on-Hudson, NY",
  },
  {
    slug: "beaver-dam-lake",
    townSlug: "cornwall",
    name: "Beaver Dam Lake",
    overview:
      "A lake community built around a private, members-only lake, offering swimming, fishing, and a tight-knit social calendar that's unusual to find this close to the city.",
    priceRange: "$410,000 – $590,000",
    homeStyles: ["Lake cottage", "Ranch", "Raised ranch"],
    pros: ["Private lake access and beach", "Active community association and events", "Good value relative to riverfront pricing"],
    cons: ["HOA/association dues for lake access", "Some homes are seasonal-cottage stock requiring updates"],
    walkability: "Car-recommended within the neighborhood; lake and clubhouse are walkable for most residents.",
    commuteToNYC: "About 85 minutes door-to-desk via Salisbury Mills park-and-ride.",
    amenities: ["Private beach and swim area", "Community clubhouse", "Summer events calendar"],
    nearbyRestaurants: ["Tortilla Mexican Grill", "Andriano's Pizza"],
    nearbyParks: ["Beaver Dam Lake (private)", "Cornwall Town Park"],
    schoolSlugs: ["cornwall-middle-school", "lee-road-elementary"],
    trends: "Demand has grown noticeably since 2021 as buyers look for lake lifestyle at a lower price point than comparable Putnam County lakes.",
    rightFor: "Families and downsizers who want a lake-community lifestyle and don't mind an association.",
    image: "/images/neighborhoods/beaver-dam-lake.jpg",
    mapQuery: "Beaver Dam Lake, Cornwall, NY",
  },
  {
    slug: "shore-road",
    townSlug: "cornwall",
    name: "Shore Road Area",
    overview:
      "Cornwall's most coveted stretch — homes along and near the Hudson with direct or partial river views, a short walk or drive from the village.",
    priceRange: "$650,000 – $1,200,000+",
    homeStyles: ["Contemporary", "Colonial", "Custom waterfront"],
    pros: ["River views and, in some cases, direct waterfront", "Closest properties to the village and yacht club", "Strong long-term value retention"],
    cons: ["Highest price point in Cornwall", "Flood zone and insurance considerations for true waterfront parcels"],
    walkability: "Walkable to the village from most of the corridor; some northern stretches are a short drive.",
    commuteToNYC: "About 80 minutes door-to-desk.",
    amenities: ["Direct Hudson River access", "Cornwall Yacht Club", "Walking distance to Main Street from the southern end"],
    nearbyRestaurants: ["Painters Tavern", "Cornwall Yacht Club (members)"],
    nearbyParks: ["Donahue Memorial Park", "Hudson riverfront paths"],
    schoolSlugs: ["cornwall-on-hudson-elementary"],
    trends: "The tightest inventory in town — true waterfront parcels rarely sit on market more than a few weeks.",
    rightFor: "Buyers prioritizing water views and willing to pay a premium for them.",
    image: "/images/neighborhoods/shore-road.jpg",
    mapQuery: "Shore Road, Cornwall-on-Hudson, NY",
  },
];

export function getNeighborhoodsByTown(townSlug: string): Neighborhood[] {
  return neighborhoods.filter((n) => n.townSlug === townSlug);
}

export function getNeighborhood(townSlug: string, slug: string): Neighborhood | undefined {
  return neighborhoods.find((n) => n.townSlug === townSlug && n.slug === slug);
}
