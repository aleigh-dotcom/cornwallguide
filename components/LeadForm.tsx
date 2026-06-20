"use client";

import { useState } from "react";

type LeadFormProps = {
  heading?: string;
  subheading?: string;
  compact?: boolean;
};

export default function LeadForm({
  heading = "Have questions about Cornwall?",
  subheading = "Get a personalized relocation guide from a local agent — no obligation.",
  compact = false,
}: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className={`card-index rounded-sm p-8 ${compact ? "" : "max-w-xl"}`}>
        <p className="font-display text-2xl text-navy mb-2">Thanks — that's in.</p>
        <p className="text-slate-ash text-sm">
          Colin will follow up shortly. If it's urgent, call{" "}
          <a href="tel:8455900680" className="text-gold underline">845-590-0680</a>.
        </p>
      </div>
    );
  }

  return (
    <div className={`card-index rounded-sm p-8 ${compact ? "" : "max-w-xl"}`}>
      <p className="font-display text-2xl text-navy mb-1">{heading}</p>
      <p className="text-slate-ash text-sm mb-6">{subheading}</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input required name="name" placeholder="Name" className="border border-navy/20 rounded-sm px-4 py-2.5 text-sm bg-cream focus:bg-white" />
          <input required type="email" name="email" placeholder="Email" className="border border-navy/20 rounded-sm px-4 py-2.5 text-sm bg-cream focus:bg-white" />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <input name="phone" placeholder="Phone" className="border border-navy/20 rounded-sm px-4 py-2.5 text-sm bg-cream focus:bg-white" />
          <select name="timeline" defaultValue="" className="border border-navy/20 rounded-sm px-4 py-2.5 text-sm bg-cream focus:bg-white text-slate-ash">
            <option value="" disabled>Moving timeline</option>
            <option>Just exploring</option>
            <option>3–6 months</option>
            <option>Within 90 days</option>
            <option>Already relocating</option>
          </select>
        </div>
        <textarea name="questions" placeholder="Questions about Cornwall? (optional)" rows={3} className="w-full border border-navy/20 rounded-sm px-4 py-2.5 text-sm bg-cream focus:bg-white" />
        <button type="submit" className="w-full sm:w-auto rounded-full bg-navy text-cream px-7 py-3 text-sm font-medium hover:bg-gold hover:text-navy transition-colors">
          Get My Guide
        </button>
      </form>
    </div>
  );
}
