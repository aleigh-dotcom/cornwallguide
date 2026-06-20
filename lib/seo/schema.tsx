import type { Neighborhood } from "@/lib/data/neighborhoods";
import type { School } from "@/lib/data/schools";
import type { Business } from "@/lib/data/businesses";
import type { RealEstateEvent } from "@/lib/data/events";

const SITE_URL = "https://www.cornwallguide.com";
const AGENT_NAME = "Colin Seitz";
const AGENT_PHONE = "+1-845-590-0680";
const AGENT_EMAIL = "cseitzrealestate@gmail.com";
const BROKERAGE = "RE/MAX Benchmark Realty Group";

export function realEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: AGENT_NAME,
    telephone: AGENT_PHONE,
    email: AGENT_EMAIL,
    worksFor: {
      "@type": "Organization",
      name: BROKERAGE,
    },
    areaServed: [
      { "@type": "Place", name: "Cornwall, NY" },
      { "@type": "Place", name: "Orange County, NY" },
      { "@type": "Place", name: "Hudson Valley, NY" },
    ],
    url: SITE_URL,
  };
}

export function placeSchema(name: string, description: string, addressLocality: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Place",
    name,
    description,
    address: {
      "@type": "PostalAddress",
      addressLocality,
      addressRegion: "NY",
      addressCountry: "US",
    },
  };
}

export function neighborhoodSchema(n: Neighborhood, townName: string) {
  return placeSchema(n.name, n.overview, townName);
}

export function localBusinessSchema(b: Business) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: b.name,
    description: b.description,
    address: b.address,
    telephone: b.phone,
    openingHours: b.hours,
  };
}

export function eventSchema(e: RealEstateEvent, townName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    startDate: e.date,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: e.location,
      address: townName,
    },
    description: e.description,
    isAccessibleForFree: e.free,
  };
}

export function schoolSchema(s: School, townName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "School",
    name: s.name,
    description: s.ratingNote,
    address: {
      "@type": "PostalAddress",
      addressLocality: townName,
      addressRegion: "NY",
      addressCountry: "US",
    },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
