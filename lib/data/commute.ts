export type CommuteDestination = {
  slug: string;
  name: string;
  drivingFromVillage: string;
  trainOption: string;
  transitNotes: string;
};

export const commuteDestinations: CommuteDestination[] = [
  {
    slug: "manhattan",
    name: "Manhattan (Midtown)",
    drivingFromVillage: "~1 hr 45 min by car via the NY State Thruway and Palisades Parkway (traffic-dependent).",
    trainOption: "Drive 15–20 min to Beacon or Salisbury Mills, then Metro-North to Grand Central (~75–90 min ride).",
    transitNotes: "Door-to-desk typically runs 75–90 minutes for most Cornwall neighborhoods using the train option.",
  },
  {
    slug: "west-point",
    name: "West Point",
    drivingFromVillage: "~20 minutes by car via Route 218 / Route 9W.",
    trainOption: "No direct rail; driving is standard.",
    transitNotes: "One of the shortest commutes in this guide — popular with USMA-affiliated families.",
  },
  {
    slug: "stewart-airport",
    name: "Stewart International Airport",
    drivingFromVillage: "~15–20 minutes by car via Route 9W and I-84.",
    trainOption: "No direct rail; driving or rideshare is standard.",
    transitNotes: "Closest commercial airport — a meaningful convenience factor for frequent flyers.",
  },
  {
    slug: "beacon-train-station",
    name: "Beacon Train Station",
    drivingFromVillage: "~15 minutes by car via the Newburgh-Beacon Bridge.",
    trainOption: "Metro-North Hudson Line direct to Grand Central, ~80 minutes.",
    transitNotes: "The most common commute route for Cornwall-on-Hudson and Shore Road residents.",
  },
  {
    slug: "white-plains",
    name: "White Plains",
    drivingFromVillage: "~1 hour by car via I-84 and the Taconic State Parkway.",
    trainOption: "No direct one-seat ride; typically requires a transfer via Beacon or driving.",
    transitNotes: "Less common commute pattern, but workable for hybrid schedules.",
  },
];

export function getCommuteDestination(slug: string): CommuteDestination | undefined {
  return commuteDestinations.find((c) => c.slug === slug);
}
