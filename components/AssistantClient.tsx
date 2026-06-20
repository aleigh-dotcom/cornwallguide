"use client";

import { useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const suggestions = [
  "What neighborhood is best for young families?",
  "What's the commute to NYC like?",
  "What are the best restaurants?",
  "Which areas have larger lots?",
  "Tell me about Quaker Mill.",
];

export default function AssistantClient() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function send(text: string) {
    if (!text.trim() || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: next.slice(0, -1) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card-index rounded-sm p-6">
      {messages.length === 0 && (
        <div className="mb-6">
          <p className="eyebrow text-slate-ash mb-3">Try asking</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-xs text-navy border border-navy/15 rounded-full px-3 py-1.5 hover:border-gold hover:text-gold"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4 mb-6 max-h-[420px] overflow-y-auto pr-1">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : ""}>
            <div
              className={`inline-block rounded-sm px-4 py-3 text-sm max-w-[85%] text-left ${
                m.role === "user" ? "bg-navy text-cream" : "bg-cream-dark text-navy"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && <p className="text-xs eyebrow text-slate-ash">Thinking…</p>}
        {error && <p className="text-xs text-red-700">{error}</p>}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex gap-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Cornwall…"
          className="flex-1 border border-navy/20 rounded-sm px-4 py-2.5 text-sm bg-cream focus:bg-white"
        />
        <button type="submit" className="rounded-full bg-navy text-cream px-6 py-2.5 text-sm font-medium hover:bg-gold hover:text-navy transition-colors">
          Ask
        </button>
      </form>
    </div>
  );
}
