"use client";

import { useEffect, useRef, useState } from "react";
import {
  emailHref,
  leadFromChat,
  leadIsWorthKeeping,
  saveBrowserLead,
  STATIC_SITE,
  whatsAppHref,
  type BrowserLead,
} from "@/lib/browser-leads";
import { CeltLogo } from "@/components/CeltLogo";
import { counsel, menuChips, welcomeText } from "@/lib/counsellor";

type Locale = "en" | "ar";
type Chip = { label: string; value: string };
type Msg = { id: string; role: "user" | "assistant"; content: string };

const COPY = {
  en: {
    title: "CELT Advisor",
    sub: "Educational Consultancy Centre",
    placeholder: "Write in English or Arabic…",
    send: "Send",
    error: "I couldn't reach the advisor. Call +965 6042 4582, or try again.",
    retry: "Try again",
    hours: "Sat–Wed 12:00–8:00 · Thu 12:00–5:00 · Fri closed",
    you: "You",
    bot: "CELT",
  },
  ar: {
    title: "مستشار CELT",
    sub: "مركز الاستشارات التعليمية",
    placeholder: "اكتب بالعربية أو بالإنجليزية…",
    send: "إرسال",
    error: "ما قدرت أوصل للمستشار. اتصل ‎+965 6042 4582 أو أعد المحاولة.",
    retry: "إعادة",
    hours: "السبت–الأربعاء 12:00–8:00 · الخميس 12:00–5:00 · الجمعة مغلق",
    you: "أنت",
    bot: "CELT",
  },
};

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

type Variant = "page" | "embed" | "widget";

export function AdvisorChat({
  embed = false,
  variant,
  onClose,
}: {
  embed?: boolean;
  variant?: Variant;
  onClose?: () => void;
}) {
  const mode: Variant = variant ?? (embed ? "embed" : "page");
  const [locale, setLocale] = useState<Locale>("en");
  const [messages, setMessages] = useState<Msg[]>([
    { id: "welcome", role: "assistant", content: welcomeText("en") },
  ]);
  const [chips, setChips] = useState<Chip[]>(menuChips("en"));
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [handoff, setHandoff] = useState<BrowserLead | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const t = COPY[locale];

  useEffect(() => {
    const key = "celt-session";
    const existing = sessionStorage.getItem(key);
    const id = existing || uid() + uid();
    sessionStorage.setItem(key, id);
    setSessionId(id);
    const savedLocale = sessionStorage.getItem("celt-locale");
    if (savedLocale === "ar" || savedLocale === "en") {
      setLocale(savedLocale);
      setMessages([{ id: "welcome", role: "assistant", content: welcomeText(savedLocale) }]);
      setChips(menuChips(savedLocale));
    }
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  function switchLocale(next: Locale) {
    setLocale(next);
    sessionStorage.setItem("celt-locale", next);
    if (messages.length === 1 && messages[0]?.id === "welcome") {
      setMessages([{ id: "welcome", role: "assistant", content: welcomeText(next) }]);
      setChips(menuChips(next));
    }
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || pending) return;
    setError("");
    const nextMessages = [...messages, { id: uid(), role: "user" as const, content }];
    setMessages(nextMessages);
    setInput("");
    setChips([]);
    setPending(true);
    try {
      if (STATIC_SITE) {
        const guided = counsel(
          nextMessages.map(({ role, content: c }) => ({ role, content: c })),
          locale,
        );
        if (guided.locale === "ar" || guided.locale === "en") setLocale(guided.locale);
        setMessages((curr) => [...curr, { id: uid(), role: "assistant", content: guided.reply }]);
        setChips(guided.chips);
        const lead = leadFromChat(sessionId || "browser", guided.profile, guided.stage, guided.locale);
        if (leadIsWorthKeeping(lead)) {
          saveBrowserLead(lead);
          setHandoff(lead);
        }
      } else {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId,
            locale,
            messages: nextMessages.map(({ role, content: c }) => ({ role, content: c })),
          }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Request failed");
        if (data.locale === "ar" || data.locale === "en") setLocale(data.locale);
        setMessages((curr) => [...curr, { id: uid(), role: "assistant", content: data.reply }]);
        setChips(Array.isArray(data.chips) ? data.chips : []);
      }
    } catch {
      setError(t.error);
    } finally {
      setPending(false);
      box.current?.focus();
    }
  }

  const shell =
    mode === "embed"
      ? "flex h-[100dvh] w-full flex-col bg-white"
      : mode === "widget"
        ? "flex h-full w-full flex-col overflow-hidden bg-white"
        : "flex h-[100dvh] w-full flex-col bg-white md:h-[min(860px,calc(100dvh-3rem))] md:overflow-hidden md:rounded-[28px] md:shadow-[0_24px_80px_rgba(7,11,36,0.28)]";

  return (
    <section
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={shell}
      style={{ fontFamily: locale === "ar" ? "var(--font-arabic)" : "var(--font-sans)" }}
    >
      <header className="flex items-center gap-3 bg-navy px-4 py-3 text-white">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_0_0_2px_rgba(232,160,16,0.55)]">
            <CeltLogo size={44} className="h-11 w-11" alt="CELT" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[17px] font-semibold tracking-tight">{t.title}</p>
            <p className="truncate text-xs text-white/75">{t.sub}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex rounded-full bg-white/10 p-1 text-xs font-semibold">
            {(["en", "ar"] as Locale[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => switchLocale(code)}
                className={`rounded-full px-2.5 py-1 ${locale === code ? "bg-gold text-navy" : "text-white/80"}`}
                aria-pressed={locale === code}
              >
                {code === "en" ? "EN" : "عربي"}
              </button>
            ))}
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full text-lg text-white/80 hover:bg-white/10"
              aria-label={locale === "ar" ? "إغلاق المستشار" : "Close advisor"}
            >
              ×
            </button>
          )}
        </div>
      </header>
      <div className="h-1 bg-gradient-to-r from-gold via-gold-soft to-royal" />

      <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto bg-paper px-3 py-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-6 shadow-sm ${
                msg.role === "user"
                  ? "rounded-br-md bg-navy text-white"
                  : "rounded-bl-md border border-mist bg-white text-ink"
              }`}
            >
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide opacity-60">
                {msg.role === "user" ? t.you : t.bot}
              </p>
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}
        {pending && (
          <div className="flex justify-start">
            <div className="typing flex gap-1 rounded-2xl border border-mist bg-white px-3 py-3" aria-label="Typing">
              <span /><span /><span />
            </div>
          </div>
        )}
        {error && (
          <div className="rounded-2xl border border-gold/40 bg-gold/10 px-3 py-3 text-sm text-navy">
            <p>{error}</p>
            <button type="button" className="mt-2 font-semibold text-royal" onClick={() => send(messages.at(-1)?.content || input)}>
              {t.retry}
            </button>
          </div>
        )}
      </div>

      {chips.length > 0 && !pending && (
        <div className="flex gap-2 overflow-x-auto bg-paper px-3 pb-2">
          {chips.map((chip) => (
            <button
              key={chip.value}
              type="button"
              onClick={() => send(chip.value)}
              className="shrink-0 rounded-full border border-navy/15 bg-white px-3 py-1.5 text-sm font-medium text-navy shadow-sm active:bg-gold active:text-navy"
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      <form
        className="border-t border-mist bg-white px-3 pt-2 pb-[max(0.7rem,env(safe-area-inset-bottom))]"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <div className="flex items-end gap-2">
          <label className="sr-only" htmlFor="celt-input">
            {t.placeholder}
          </label>
          <textarea
            id="celt-input"
            ref={box}
            rows={1}
            value={input}
            placeholder={t.placeholder}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            className="max-h-28 min-h-11 flex-1 resize-none rounded-2xl border border-mist bg-paper px-3 py-2.5 text-[15px] outline-none focus:border-gold"
          />
          <button
            type="submit"
            disabled={pending || !input.trim()}
            className="h-11 rounded-2xl bg-gold px-4 font-semibold text-navy disabled:opacity-40"
          >
            {t.send}
          </button>
        </div>
        {STATIC_SITE && handoff && (
          <div className="mb-2 rounded-2xl bg-paper px-3 py-2 text-xs leading-5 text-navy">
            <p>Saved on this device. Send it to CELT so a counsellor can follow up.</p>
            <p className="mt-1 flex flex-wrap gap-3 font-semibold">
              <a className="text-royal" href={whatsAppHref(handoff)} target="_blank" rel="noreferrer">
                WhatsApp +965 6042 4582
              </a>
              <a className="text-gold-deep" href={emailHref(handoff)}>
                Email info@ccc-edu.org
              </a>
            </p>
          </div>
        )}
        <p className="mt-2 text-center text-[11px] text-ink/60">
          {t.hours}
          <span className="mx-1">·</span>
          <a className="font-semibold text-navy" href="tel:+96560424582">
            +965 6042 4582
          </a>
        </p>
      </form>
    </section>
  );
}
