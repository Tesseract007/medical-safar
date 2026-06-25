"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Loader2, Sparkles } from "lucide-react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
}

interface AICounselorTerminalProps {
  userEmail: string;
  bearerToken?: string | null;
}

// ---------------------------------------------------------------------------
// Suggested prompts
// ---------------------------------------------------------------------------

const SUGGESTIONS = [
  "Which colleges can I get with my rank?",
  "What is AIQ vs state quota counseling?",
  "How does MCC round 2 stray vacancy work?",
  "Should I choose MBBS at a Deemed or Government college?",
];

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 py-0.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.8s" }}
        />
      ))}
    </span>
  );
}

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      {/* Avatar */}
      <div
        className={`h-7 w-7 shrink-0 rounded-full flex items-center justify-center text-xs font-bold mt-0.5
          ${isUser
            ? "bg-emerald-600 text-white"
            : "bg-slate-100 dark:bg-slate-700 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
          }`}
      >
        {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed
          ${isUser
            ? "bg-emerald-600 text-white rounded-tr-sm"
            : "bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-tl-sm"
          }`}
      >
        {msg.streaming && msg.content === "" ? (
          <TypingDots />
        ) : (
          <>
            {msg.content}
            {msg.streaming && (
              <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-emerald-400 align-middle" />
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function AICounselorTerminal({ userEmail, bearerToken }: AICounselorTerminalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I'm your Medical Safar AI Counselor. I can help you understand NEET counseling rounds, college eligibility, AIQ vs state quota, and more. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Tracks whether the user has manually scrolled upward inside the chat box
  const userScrolledUp = useRef(false);

  // Detect manual upward scroll inside the chat container and pause auto-scroll
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    function onScroll() {
      if (!container) return;
      const distanceFromBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight;
      // If the user is more than 60px above the bottom, they scrolled up intentionally
      userScrolledUp.current = distanceFromBottom > 60;
    }

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll the chat container (not the window) to the bottom after each message update.
  // Aborts silently if the user has scrolled up to read earlier messages.
  useEffect(() => {
    if (userScrolledUp.current) return;
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // Resume auto-scroll when the user sends a new message
  function resumeAutoScroll() {
    userScrolledUp.current = false;
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }
  }

  async function sendMessage(query: string) {
    const trimmed = query.trim();
    if (!trimmed || isStreaming) return;

    setInput("");
    resumeAutoScroll(); // user intentionally sent — snap back to bottom

    // Append user message
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    // Placeholder streaming AI message
    const aiMsgId = `a-${Date.now()}`;
    const aiMsg: Message = {
      id: aiMsgId,
      role: "assistant",
      content: "",
      streaming: true,
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setIsStreaming(true);

    // Build message history for context (exclude the placeholder we just added)
    const historyForBackend = messages
      .filter((m) => !m.streaming)
      .map((m) => ({ role: m.role, content: m.content }));

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {}),
        },
        body: JSON.stringify({
          email: userEmail,
          userQuery: trimmed,
          messageHistory: historyForBackend,
        }),
      });

      if (!res.ok || !res.body) {
        throw new Error(`Backend error ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const event = JSON.parse(line.slice(6));

            if (event.type === "delta") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === aiMsgId
                    ? { ...m, content: m.content + event.content }
                    : m
                )
              );
            } else if (event.type === "done") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === aiMsgId ? { ...m, streaming: false } : m
                )
              );
            } else if (event.type === "error") {
              throw new Error(event.message);
            }
          } catch {
            // Malformed SSE line — skip
          }
        }
      }
    } catch (err) {
      const errorText =
        err instanceof Error
          ? err.message
          : "Could not reach the AI service. Make sure the backend is running.";

      setMessages((prev) =>
        prev.map((m) =>
          m.id === aiMsgId
            ? { ...m, content: errorText, streaming: false }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  return (
    /* ── AI Signal wrapper — conic gradient spinning border ── */
    <div className={`ai-signal rounded-2xl overflow-hidden ${isStreaming ? "ai-signal-active" : ""}`}>
    {/* Solid dark background — prevents the rotating gradient border from
        bleeding into the chat area. Light mode uses white for same reason. */}
    <div className="ai-signal-inner flex flex-col bg-white dark:bg-[#0c1122] overflow-hidden">
      {/* ── Terminal header ─────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-400/40 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10">
          <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">Medical Safar AI Counselor</p>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">RAG-powered · White Coat exclusive</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">Online</span>
        </div>
      </div>

      {/* ── Message history — scroll isolated inside this container ───────── */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto px-5 py-4 space-y-4 max-h-[420px] min-h-[240px] bg-slate-50/50 dark:bg-transparent"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <MessageBubble key={msg.id} msg={msg} />
          ))}
        </AnimatePresence>
      </div>

      {/* ── Suggestion chips ─────────────────────────────────────────────── */}
      {messages.length <= 2 && !isStreaming && (
        <div className="px-5 pb-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 px-3 py-1 text-xs text-slate-500 dark:text-slate-400 hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* ── Input bar ───────────────────────────────────────────────────── */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-transparent px-4 py-3 flex items-end gap-3">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about counseling rounds, colleges, cutoffs…"
          rows={1}
          disabled={isStreaming}
          className="flex-1 resize-none rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/40 transition-all disabled:opacity-50 max-h-32"
          style={{ scrollbarWidth: "none" }}
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isStreaming}
          className="h-10 w-10 shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(16,185,129,0.4)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
          aria-label="Send message"
        >
          {isStreaming ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
    </div>
  );
}
