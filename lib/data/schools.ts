export type School = {
  slug: string;
  townSlug: string;
  name: string;
  level: "Elementary" | "Middle" | "High School";
  ratingNote: string;
  enrollment: string;
  programs: string[];
  sports: string[];
  commuteNote: string;
  parentNotes: string[];
  nearbyNeighborhoodSlugs: string[];
  image: string;
};

export const schools: School[] = [
  {
    slug: "cornwall-central-high-school",
    townSlug: "cornwall",
    name: "Cornwall Central High School",
    level: "High School",
    ratingNote: "Generally well-regarded within Orange County, with a strong music and athletics tradition and a comprehensive AP course list.",
    enrollment: "Approximately 1,000 students, grades 9–12.",
    programs: ["AP coursework across core subjects", "Career & Technical Education pathways", "Marching band and music program"],
    sports: ["Football", "Soccer", "Wrestling", "Track & Field", "Swimming"],
    commuteNote: "Central to the district — most Cornwall neighborhoods are a 10–15 minute bus ride.",
    parentNotes: [
      "Families relocating from NYC often note the campus feels larger and more spread out than city schools.",
      "Athletics and music programs are a draw for families coming from competitive suburban districts.",
    ],
    nearbyNeighborhoodSlugs: ["mountainville", "quaker-mill"],
    image: "/images/schools/cornwall-central-high.jpg",
  },
  {
    slug: "cornwall-middle-school",
    townSlug: "cornwall",
    name: "Cornwall Middle School",
    level: "Middle",
    ratingNote: "Serves grades 6–8 with a team-based academic structure that families relocating mid-school-year find easy to integrate into.",
    enrollment: "Approximately 700 students, grades 6–8.",
    programs: ["Team-based academics", "Band and chorus", "Student council and clubs"],
    sports: ["Modified soccer", "Modified basketball", "Modified track"],
    commuteNote: "Located centrally; most students are bused, with drives under 10 minutes from most neighborhoods.",
    parentNotes: [
      "Mid-year transfers are common given the volume of relocating families — the school has experience onboarding new students.",
    ],
    nearbyNeighborhoodSlugs: ["mountainville", "quaker-mill", "beaver-dam-lake"],
    image: "/images/schools/cornwall-middle.jpg",
  },
  {
    slug: "willow-avenue-elementary",
    townSlug: "cornwall",
    name: "Willow Avenue Elementary",
    level: "Elementary",
    ratingNote: "A neighborhood elementary school known for a tight-knit PTA and consistent staffing.",
    enrollment: "Approximately 350 students, grades K–5.",
    programs: ["Full-day kindergarten", "Reading specialist support", "Art and music weekly"],
    sports: ["Intramural sports and recess clubs"],
    commuteNote: "Serves the Mountainville side of town; most families are a 5–10 minute drive.",
    parentNotes: ["Active PTA hosts frequent family events, which families say helps new arrivals meet people quickly."],
    nearbyNeighborhoodSlugs: ["mountainville"],
    image: "/images/schools/willow-avenue-elementary.jpg",
  },
  {
    slug: "lee-road-elementary",
    townSlug: "cornwall",
    name: "Lee Road Elementary",
    level: "Elementary",
    ratingNote: "Serves the Quaker Mill and Beaver Dam Lake side of town with a focus on smaller class sizes.",
    enrollment: "Approximately 400 students, grades K–5.",
    programs: ["Full-day kindergarten", "STEM enrichment block", "Before/after-school care on-site"],
    sports: ["Intramural sports and recess clubs"],
    commuteNote: "Most served neighborhoods are a 5-minute drive; bus service covers the full zone.",
    parentNotes: ["On-site before/after care is frequently cited by relocating parents managing NYC commute schedules."],
    nearbyNeighborhoodSlugs: ["quaker-mill", "beaver-dam-lake"],
    image: "/images/schools/lee-road-elementary.jpg",
  },
  {
    slug: "cornwall-on-hudson-elementary",
    townSlug: "cornwall",
    name: "Cornwall-on-Hudson Elementary",
    level: "Elementary",
    ratingNote: "The village school, within walking distance for many Cornwall-on-Hudson and Shore Road families.",
    enrollment: "Approximately 380 students, grades K–5.",
    programs: ["Full-day kindergarten", "Walk-to-school program for village residents", "Art and music weekly"],
    sports: ["Intramural sports and recess clubs"],
    commuteNote: "Walkable for much of the village; bused for outlying Firthcliffe and Shore Road addresses.",
    parentNotes: ["Walkability is the single most-mentioned reason village families choose this school zone."],
    nearbyNeighborhoodSlugs: ["cornwall-on-hudson", "firthcliffe", "shore-road"],
    image: "/images/schools/cornwall-on-hudson-elementary.jpg",
  },
];

export function getSchoolsByTown(townSlug: string): School[] {
  return schools.filter((s) => s.townSlug === townSlug);
}

export function getSchool(townSlug: string, slug: string): School | undefined {
  return schools.find((s) => s.townSlug === townSlug && s.slug === slug);
}
