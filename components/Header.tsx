import Link from "next/link";

const nav = [
  { href: "/town/cornwall/neighborhoods", label: "Neighborhoods" },
  { href: "/town/cornwall/schools", label: "Schools" },
  { href: "/town/cornwall/businesses", label: "Directory" },
  { href: "/town/cornwall/events", label: "Events" },
  { href: "/town/cornwall/real-estate/homes-for-sale", label: "Real Estate" },
  { href: "/town/cornwall/commute", label: "Commute" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-navy/10">
      <div className="max-w-content mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="flex flex-col leading-none shrink-0">
          <span className="font-display text-2xl tracking-tight text-navy">Cornwall Guide</span>
          <span className="eyebrow text-slate-ash mt-1">Hudson Valley, NY</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-navy/80 hover:text-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/town/cornwall/assistant"
          className="hidden sm:inline-flex items-center rounded-full bg-navy text-cream px-5 py-2.5 text-sm font-medium hover:bg-gold hover:text-navy transition-colors shrink-0"
        >
          Talk With Colin
        </Link>
      </div>
    </header>
  );
}
