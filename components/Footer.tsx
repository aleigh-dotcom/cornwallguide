import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0A1626] text-cream mt-24">
      <div className="max-w-content mx-auto px-6 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl mb-3">Cornwall Guide</p>
          <p className="text-sm text-cream/70 leading-relaxed">
            A local lifestyle and relocation resource for Cornwall, NY and the surrounding Hudson Valley.
          </p>
        </div>
        <div>
          <p className="eyebrow text-gold mb-3">Explore</p>
          <ul className="space-y-2 text-sm text-cream/80">
            <li><Link href="/town/cornwall/neighborhoods" className="hover:text-gold">Neighborhoods</Link></li>
            <li><Link href="/town/cornwall/schools" className="hover:text-gold">Schools</Link></li>
            <li><Link href="/town/cornwall/businesses" className="hover:text-gold">Local Directory</Link></li>
            <li><Link href="/town/cornwall/events" className="hover:text-gold">Events Calendar</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-gold mb-3">Relocating</p>
          <ul className="space-y-2 text-sm text-cream/80">
            <li><Link href="/town/cornwall/relocation/moving-to-cornwall-ny" className="hover:text-gold">Moving to Cornwall</Link></li>
            <li><Link href="/town/cornwall/commute" className="hover:text-gold">Commute Guide</Link></li>
            <li><Link href="/town/cornwall/real-estate/homes-for-sale" className="hover:text-gold">Homes for Sale</Link></li>
            <li><Link href="/town/cornwall/assistant" className="hover:text-gold">Ask the Local Assistant</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-gold mb-3">Colin Seitz</p>
          <p className="text-sm text-cream/80 leading-relaxed">
            Licensed Associate Real Estate Broker<br />
            RE/MAX Benchmark Realty Group<br />
            <a href="tel:8455900680" className="hover:text-gold">845-590-0680</a><br />
            <a href="mailto:cseitzrealestate@gmail.com" className="hover:text-gold">cseitzrealestate@gmail.com</a>
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Cornwall Guide. Powered by Colin Seitz, RE/MAX Benchmark Realty Group. Equal Housing Opportunity.
      </div>
    </footer>
  );
}
