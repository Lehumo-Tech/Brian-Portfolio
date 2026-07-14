"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Send, Terminal, Sparkles } from "lucide-react";

/**
 * Zone 5 contact terminal. Posts to /api/contact (Prisma persistence + AI
 * summary + email forward to jaytmokwena@gmail.com). Styled as a holographic
 * command console with warm, benefit-driven copy that invites submission.
 */
export function ContactTerminal() {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", intent: "Engineering role", message: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({ title: "Missing fields", description: "Name, email, and message are required.", variant: "destructive" });
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      toast({
        title: data.emailed ? "Transmission sent — Brian will be in touch" : "Transmission received",
        description: data.aiSummary || "Thanks — Brian will respond shortly.",
      });
      setForm({ name: "", email: "", company: "", intent: "Engineering role", message: "" });
    } catch {
      toast({ title: "Transmission failed", description: "Please try again or email directly.", variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

  const field =
    "w-full rounded-md border border-emerald-400/30 bg-emerald-950/30 px-3.5 py-2.5 text-base text-emerald-50 placeholder:text-emerald-300/45 outline-none transition-colors focus:border-emerald-400/80 focus:bg-emerald-950/50 focus:ring-1 focus:ring-emerald-400/40 backdrop-blur-sm";

  return (
    <form
      onSubmit={submit}
      className="pointer-events-auto mt-7 w-full max-w-md rounded-2xl border border-emerald-400/25 bg-black/55 p-5 backdrop-blur-xl"
      style={{ boxShadow: "0 20px 60px -20px rgba(0,0,0,0.7), 0 0 40px -10px rgba(52,211,153,0.2)" }}
    >
      {/* header row */}
      <div className="mb-4 flex items-center gap-2.5 text-emerald-300">
        <img
          src="/brian-profile.png"
          alt=""
          className="h-7 w-7 rounded-full object-cover ring-1 ring-emerald-400/40"
        />
        <Terminal className="h-4 w-4" />
        <span className="font-mono text-xs uppercase tracking-[0.2em]">connect --new</span>
        <span className="ml-auto flex gap-1">
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/60" />
          <span className="h-2 w-2 rounded-full bg-pink-400/60" />
        </span>
      </div>

      {/* benefit-driven subhead + reply promise */}
      <h3 className="text-lg font-semibold text-white">What do you want to build?</h3>
      <p className="mt-1 text-[13px] leading-relaxed text-slate-300/85">
        Tell me about the role, the platform, or the idea. I read every message and reply within 24 hours.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          className={field}
          placeholder="Your name"
          aria-label="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className={field}
          type="email"
          placeholder="Email"
          aria-label="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>
      <input
        className={`${field} mt-3`}
        placeholder="Company / organisation (optional)"
        aria-label="Company"
        value={form.company}
        onChange={(e) => setForm({ ...form, company: e.target.value })}
      />
      <select
        className={`${field} mt-3`}
        aria-label="Intent"
        value={form.intent}
        onChange={(e) => setForm({ ...form, intent: e.target.value })}
      >
        <option>Engineering role</option>
        <option>Political-tech project</option>
        <option>AI / strategy collaboration</option>
        <option>Speaking / advisory</option>
        <option>Other</option>
      </select>
      <textarea
        className={`${field} mt-3 min-h-[110px] resize-y`}
        placeholder="Share the big idea — a platform to ship, a role to fill, a problem to solve…"
        aria-label="Message"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />

      <button
        type="submit"
        disabled={sending}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-400 px-4 py-3 text-sm font-bold text-emerald-950 transition-all hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
        style={{ boxShadow: "0 0 24px -4px rgba(52,211,153,0.5)" }}
      >
        <Send className="h-4 w-4" />
        {sending ? "Transmitting…" : "Send your message"}
        {!sending && <Sparkles className="ml-0.5 h-3.5 w-3.5 opacity-70" />}
      </button>

      <p className="mt-3 text-center text-[11px] text-slate-500">
        Or email directly · <a href="mailto:jaytmokwena@gmail.com" className="text-emerald-300/80 underline-offset-2 hover:underline">jaytmokwena@gmail.com</a>
      </p>
    </form>
  );
}
