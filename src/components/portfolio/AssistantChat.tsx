"use client";

import { useEffect, useRef, useState } from "react";
import { usePortfolio } from "@/lib/scroll-store";
import { Sparkles, X, Send, Bot } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What's Brian's most political-tech project?",
  "Is Brian available for Q1 2026?",
  "How does he use AI in his workflow?",
  "What's his core tech stack?",
];

/**
 * Floating AI concierge ("NEXUS") — grounded in Brian's resume via /api/chat.
 * Showcases the AI Nexus theme: visitors can interrogate the portfolio
 * conversationally instead of just reading it.
 */
export function AssistantChat() {
  const open = usePortfolio((s) => s.assistantOpen);
  const setOpen = usePortfolio((s) => s.setAssistantOpen);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-6, -1), message: trimmed }),
      });
      const data = await res.json();
      const reply: string = data?.reply ?? data?.error ?? "Sorry, I couldn't reach the nexus.";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Connection to the nexus dropped. Try again in a moment." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed bottom-0 right-0 z-40 flex h-[100dvh] w-full flex-col overflow-hidden border border-pink-400/30 bg-black/85 shadow-2xl backdrop-blur-xl sm:bottom-4 sm:right-4 sm:h-[min(560px,80vh)] sm:w-[min(380px,92vw)] sm:rounded-2xl"
      role="dialog"
      aria-label="AI assistant"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {/* header */}
      <div className="flex items-center gap-2 border-b border-pink-400/20 bg-pink-950/30 px-4 py-3">
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-pink-500/20">
          <Bot className="h-4 w-4 text-pink-300" />
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-black bg-emerald-400" />
        </span>
        <div className="flex-1">
          <p className="text-sm font-semibold text-pink-100">NEXUS</p>
          <p className="text-[10px] text-pink-300/70">AI concierge · {profile.name}</p>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="rounded-md p-1.5 text-pink-300/70 transition-colors hover:bg-pink-500/10 hover:text-pink-200"
          aria-label="Close assistant"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* messages */}
      <div
        ref={scrollRef}
        className="max-h-96 flex-1 space-y-3 overflow-y-auto px-4 py-4"
        style={{ scrollbarWidth: "thin" }}
      >
        {messages.length === 0 && (
          <div className="space-y-3">
            <div className="rounded-2xl rounded-tl-sm bg-pink-500/10 px-3 py-2 text-sm text-pink-100">
              <Sparkles className="mr-1 inline h-3.5 w-3.5" />
              I'm NEXUS — ask me anything about Brian's work, stack, or availability.
            </div>
            <div className="space-y-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="block w-full rounded-lg border border-pink-400/20 bg-pink-950/20 px-3 py-2 text-left text-xs text-pink-100/90 transition-colors hover:border-pink-400/50 hover:bg-pink-500/10"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                m.role === "user"
                  ? "rounded-br-sm bg-cyan-500/20 text-cyan-50"
                  : "rounded-tl-sm bg-pink-500/10 text-pink-50"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-1 rounded-2xl rounded-tl-sm bg-pink-500/10 px-3 py-3">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-pink-300"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-pink-400/20 bg-black/40 px-3 py-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask NEXUS…"
          className="flex-1 rounded-lg border border-pink-400/25 bg-pink-950/20 px-3 py-2 text-sm text-pink-50 placeholder:text-pink-300/40 outline-none focus:border-pink-400/60"
          aria-label="Message"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-lg bg-pink-500/80 p-2 text-pink-950 transition-colors hover:bg-pink-400 disabled:opacity-40"
          aria-label="Send"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
