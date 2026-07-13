"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { profile } from "@/lib/portfolio-data";
import { Github, Linkedin, Mail, Send, Terminal } from "lucide-react";

/**
 * Zone 5 contact terminal. Posts to /api/contact (Prisma persistence + AI
 * summary). Styled as a holographic command console. Also surfaces social links.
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

  const field = "w-full rounded-md border border-emerald-400/30 bg-emerald-950/30 px-3 py-2.5 text-base text-emerald-50 placeholder:text-emerald-300/40 outline-none focus:border-emerald-400/70 focus:ring-1 focus:ring-emerald-400/40 backdrop-blur-sm";

  return (
    <form
      onSubmit={submit}
      className="pointer-events-auto mt-8 w-full max-w-md rounded-2xl border border-emerald-400/25 bg-black/40 p-5 backdrop-blur-xl"
    >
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

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
        placeholder="Company / organization (optional)"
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
        className={`${field} mt-3 min-h-[96px] resize-y`}
        placeholder="Your message…"
        aria-label="Message"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />

      <button
        type="submit"
        disabled={sending}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500/90 px-4 py-2.5 text-sm font-semibold text-emerald-950 transition-all hover:bg-emerald-400 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {sending ? "Transmitting…" : "Send transmission"}
      </button>

      <div className="mt-5 flex items-center justify-center gap-5 border-t border-emerald-400/15 pt-4">
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="text-emerald-300/70 transition-colors hover:text-emerald-200" aria-label="GitHub">
          <Github className="h-5 w-5" />
        </a>
        <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-emerald-300/70 transition-colors hover:text-emerald-200" aria-label="LinkedIn">
          <Linkedin className="h-5 w-5" />
        </a>
        <a href={profile.socials.email} className="text-emerald-300/70 transition-colors hover:text-emerald-200" aria-label="Email">
          <Mail className="h-5 w-5" />
        </a>
      </div>
    </form>
  );
}
