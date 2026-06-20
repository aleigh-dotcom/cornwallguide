import { NextRequest, NextResponse } from "next/server";
import { neighborhoods } from "@/lib/data/neighborhoods";
import { schools } from "@/lib/data/schools";
import { businesses } from "@/lib/data/businesses";
import { commuteDestinations } from "@/lib/data/commute";
import { towns } from "@/lib/data/towns";

export const runtime = "nodejs";

function buildKnowledgeBase() {
  return JSON.stringify({
    towns: towns.filter((t) => t.live),
    neighborhoods,
    schools,
    businesses,
    commuteDestinations,
  });
}

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Missing message" }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Assistant is not configured yet. Set ANTHROPIC_API_KEY in your deployment environment." },
        { status: 500 }
      );
    }

    const systemPrompt = `You are the Cornwall Guide local assistant — a friendly, knowledgeable concierge for people considering Cornwall, NY.
Search the site content provided below FIRST before answering. Only use general knowledge to fill small gaps; never invent specific addresses, prices, or school ratings not present in the data.
Keep answers concise (3-6 sentences), warm, and specific to Cornwall. If asked about buying or selling, suggest connecting with Colin Seitz directly (845-590-0680, cseitzrealestate@gmail.com) without being pushy.

SITE CONTENT (JSON):
${buildKnowledgeBase()}`;

    const messages = [
      ...(Array.isArray(history) ? history : []),
      { role: "user", content: message },
    ];

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 500,
        system: systemPrompt,
        messages,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json({ error: "Assistant request failed", detail: errText }, { status: 502 });
    }

    const data = await response.json();
    const text = data.content?.find((c: { type: string }) => c.type === "text")?.text ?? "";

    return NextResponse.json({ reply: text });
  } catch (err) {
    return NextResponse.json({ error: "Unexpected error", detail: String(err) }, { status: 500 });
  }
}
