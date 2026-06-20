import Link from "next/link";
import { getTown, towns } from "@/lib/data/towns";
import { getEventsByTown } from "@/lib/data/events";
import { StatStrip, SectionEyebrow } from "@/components/Cards";
import LeadForm from "@/components/LeadForm";
import { formatEventDate } from "@/lib/utils";
import { JsonLd, realEstateAgentSchema } from "@/lib/seo/schema";

const contents = [
  { n: "01", title: "Neighborhoods", desc: "Six distinct pockets of Cornwall, from village walkability to lake life and river views.", href: "/town/cornwall/neighborhoods" },
  { n: "02", title: "Schools", desc: "What relocating parents actually want to know about each school zone.", href: "/town/cornwall/schools" },
  { n: "03", title: "Local Directory", desc: "Restaurants, coffee, parks, healthcare, and more — sorted by category.", href: "/town/cornwall/businesses" },
  { n: "04", title: "Relocation Hub", desc: "Cost of living, town comparisons, and what your first year actually looks like.", href: "/town/cornwall/relocation/moving-to-cornwall-ny" },
  { n: "05", title: "Events Calendar", desc: "Farmers markets, festivals, and the town's seasonal rhythm.", href: "/town/cornwall/events" },
  { n: "06", title: "Real Estate", desc: "Current homes for sale, waterfront, luxury, and new construction.", href: "/town/cornwall/real-estate/homes-for-sale" },
  { n: "07", title: "Commute Guide", desc: "Realistic door-to-desk times to Manhattan, West Point, and beyond.", href: "/town/cornwall/commute" },
  { n: "08", title: "Ask the Assistant", desc: "A Cornwall-only AI assistant trained on this guide.", href: "/town/cornwall/assistant" },
];

export default function HomePage() {
  const cornwall = getTown("cornwall")!;
  const upcoming = getEventsByTown("cornwall").slice(0, 3);
  const otherTowns = towns.filter((t) => t.slug !== "cornwall");

  return (
    <>
      <JsonLd data={realEstateAgentSchema()} />

      {/* Hero */}
      <section className="border-b border-navy/10">
        <div className="max-w-content mx-auto px-6 pt-16 pb-14 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-end">
          <div>
            <span className="eyebrow text-gold">Orange County · Hudson Valley, NY</span>
            <h1 className="font-display text-5xl sm:text-6xl text-navy leading-[1.05] mt-4 italic">
              Thinking About Cornwall, NY?
            </h1>
            <p className="text-lg text-slate-ash mt-5 max-w-xl leading-relaxed">
              Explore neighborhoods, schools, restaurants, events, housing, and everything that makes
              Cornwall one of the Hudson Valley's most desirable places to live.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/town/cornwall/neighborhoods" className="rounded-full bg-navy text-cream px-7 py-3.5 text-sm font-medium hover:bg-gold hover:text-navy transition-colors">
                Explore Cornwall
              </Link>
              <Link href="/town/cornwall/assistant" className="rounded-full border border-navy text-navy px-7 py-3.5 text-sm font-medium hover:border-gold hover:text-gold transition-colors">
                Talk With Colin
              </Link>
            </div>
          </div>
          <div className="card-index rounded-sm p-6">
            <p className="eyebrow text-slate-ash mb-4">Cornwall Market Snapshot — {cornwall.marketSnapshot?.updated}</p>
            <StatStrip
              stats={[
                { label: "Median Price", value: cornwall.marketSnapshot!.medianPrice },
                { label: "Avg. Days on Market", value: String(cornwall.marketSnapshot!.avgDaysOnMarket) },
                { label: "New Listings (30d)", value: String(cornwall.marketSnapshot!.newListingsLast30) },
                { label: "Active Inventory", value: String(cornwall.marketSnapshot!.activeInventory) },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Table of contents grid */}
      <section className="max-w-content mx-auto px-6 py-16">
        <SectionEyebrow>The Guide, At a Glance</SectionEyebrow>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-navy/10 border border-navy/10">
          {contents.map((c) => (
            <Link key={c.n} href={c.href} className="bg-cream hover:bg-white p-6 group transition-colors">
              <span className="font-mono text-xs text-gold">{c.n}</span>
              <h3 className="font-display text-lg text-navy mt-2 group-hover:text-gold transition-colors">{c.title}</h3>
              <p className="text-sm text-slate-ash mt-2 leading-relaxed">{c.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Intro / about Cornwall */}
      <section className="max-w-content mx-auto px-6 py-4 grid lg:grid-cols-[0.6fr_0.4fr] gap-12">
        <div>
          <SectionEyebrow>About This Town</SectionEyebrow>
          <p className="font-display text-2xl text-navy leading-snug mb-4 italic">
            {cornwall.tagline}
          </p>
          <p className="text-slate-ash leading-relaxed">{cornwall.intro}</p>
        </div>
        <div>
          <SectionEyebrow>Coming Up</SectionEyebrow>
          <ul className="space-y-3">
            {upcoming.map((e) => (
              <li key={e.slug} className="flex items-baseline justify-between border-b border-navy/10 pb-3">
                <div>
                  <p className="text-navy font-medium text-sm">{e.title}</p>
                  <p className="text-xs text-slate-ash">{e.location}</p>
                </div>
                <span className="eyebrow text-gold whitespace-nowrap ml-4">{formatEventDate(e.date)}</span>
              </li>
            ))}
          </ul>
          <Link href="/town/cornwall/events" className="inline-block mt-4 text-xs eyebrow text-navy/60 hover:text-gold">
            Full events calendar →
          </Link>
        </div>
      </section>

      {/* Other towns teaser */}
      <section className="max-w-content mx-auto px-6 py-16">
        <SectionEyebrow>Expanding Across the Hudson Valley</SectionEyebrow>
        <p className="text-slate-ash max-w-2xl mb-6">
          Cornwall Guide is built to grow town by town. These are next on the list — check back as they go live.
        </p>
        <div className="flex flex-wrap gap-3">
          {otherTowns.map((t) => (
            <span key={t.slug} className="eyebrow text-slate-ash border border-navy/15 rounded-full px-4 py-2">
              {t.name}, {t.county}
            </span>
          ))}
        </div>
      </section>

      <section className="max-w-content mx-auto px-6 py-16">
        <LeadForm />
      </section>
    </>
  );
}
