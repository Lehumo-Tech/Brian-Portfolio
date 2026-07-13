import { NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";
import { db } from "@/lib/db";
import { sendContactEmail } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Contact terminal (Zone 5). Three things happen, each resilient on its own:
 *  1. AI triage summary (best-effort — non-blocking on failure)
 *  2. Persist to Prisma (source of truth — always succeeds if DB is up)
 *  3. Forward to Brian's inbox at jaytmokwena@gmail.com (best-effort — skipped
 *     if SMTP env vars aren't set, but the DB record is still saved)
 */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const company = body?.company ? String(body.company).trim() : null;
    const intent = body?.intent ? String(body.intent).trim() : null;
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 },
      );
    }
    // basic email sanity
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }

    // 1) Generate a concise AI triage summary (best-effort).
    let aiSummary: string | null = null;
    try {
      const zai = await ZAI.create();
      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: "assistant",
            content:
              "You triage inbound portfolio messages for Brian Mokwena (Full-Stack Developer & Political Tech Specialist). Reply with ONE short line: an emoji + intent label + urgency (low/med/high) + a 6-10 word gist. Example: '🟠 Political-tech project · med · ARRC-style secure portal needed'.",
          },
          {
            role: "user",
            content: `From: ${name} <${email}>${company ? `\nCompany: ${company}` : ""}\nIntent: ${intent ?? "unspecified"}\nMessage: ${message}`,
          },
        ],
        thinking: { type: "disabled" },
      });
      aiSummary = completion.choices[0]?.message?.content?.trim().slice(0, 200) ?? null;
    } catch (aiErr) {
      console.error("[/api/contact] AI summary failed:", aiErr);
    }

    // 2) Persist to the database (source of truth).
    const saved = await db.contactMessage.create({
      data: { name, email, company, intent, message, aiSummary },
    });

    // 3) Forward to Brian's inbox (best-effort — never fails the request).
    const emailed = await sendContactEmail({
      name, email, company, intent, message, aiSummary,
    }).catch((e) => {
      console.error("[/api/contact] email forward failed:", e);
      return false;
    });

    return NextResponse.json({
      ok: true,
      id: saved.id,
      emailed,
      aiSummary: aiSummary ?? "Thanks — Brian will respond shortly.",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[/api/contact] error:", message);
    return NextResponse.json({ error: "Could not save message", detail: message }, { status: 500 });
  }
}
