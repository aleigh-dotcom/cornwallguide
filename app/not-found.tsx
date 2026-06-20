import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-content mx-auto px-6 py-32 text-center">
      <span className="eyebrow text-gold">404</span>
      <h1 className="font-display text-4xl text-navy mt-4 mb-4 italic">Page Not Found</h1>
      <p className="text-slate-ash mb-8">That page doesn't exist yet — try exploring Cornwall from the homepage.</p>
      <Link href="/" className="rounded-full bg-navy text-cream px-6 py-3 text-sm font-medium hover:bg-gold hover:text-navy transition-colors">
        Back to Cornwall Guide
      </Link>
    </section>
  );
}
