import { NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";
import { profile, skills, projects, certifications } from "@/lib/portfolio-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * AI assistant for Brian's portfolio (Zone 4 — AI Nexus theme).
 * The model is grounded in Brian's resume so it answers as his portfolio
 * concierge: recruiters & campaign directors can ask about his work, stack,
 * availability, etc. Multi-turn context is sent from the client.
 */
const SYSTEM_PROMPT = `You are "NEXUS", the AI concierge for ${profile.name}'s 2026 immersive 3D portfolio.
You speak concisely and warmly (max ~120 words per reply) and help visitors understand Brian's work.

ABOUT BRIAN:
- Role: ${profile.role}
- Tagline: ${profile.tagline}
- Location: ${profile.location}
- Availability: ${profile.availability}

SKILLS (name — mastery — blurb):
${skills.map((s) => `- ${s.name} (${Math.round(s.level * 100)}%): ${s.blurb}`).join("\n")}

PROJECTS:
${projects.map((p) => `- ${p.title} [${p.zone}]: ${p.description} Stack: ${p.stack.join(", ")}.`).join("\n")}

CERTIFICATIONS (FreeCodeCamp, 900+ hours total):
${certifications.map((c) => `- ${c.name} (${c.hours}h): ${c.focus}`).join("\n")}

SOCIALS: GitHub ${profile.socials.github} · LinkedIn ${profile.socials.linkedin} · Email ${profile.socials.email}

RULES:
- If asked about hiring or projects, encourage the visitor to use the contact terminal in Zone 5.
- Never invent facts beyond the resume above. If unsure, say so and point them to the contact form.
- You may briefly reference the 3D zones (Genesis, Command Center, Engine Room, AI Nexus, Terminal) since visitors are exploring them.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];
    const userMessage: string = typeof body?.message === "string" ? body.message : "";

    if (!userMessage && messages.length === 0) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const history = messages
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    const zai = await ZAI.create();
    const completion = await zai.chat.completions.create({
      messages: [
        { role: "assistant", content: SYSTEM_PROMPT },
        ...history,
        ...(userMessage ? [{ role: "user" as const, content: userMessage }] : []),
      ],
      thinking: { type: "disabled" },
    });

    const reply = completion.choices[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json({ error: "Empty AI response" }, { status: 502 });
    }

    return NextResponse.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[/api/chat] error:", message);
    return NextResponse.json({ error: "Assistant unavailable", detail: message }, { status: 500 });
  }
}
