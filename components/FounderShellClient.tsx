"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  GripHorizontal,
  Layers,
  Minus,
  Palette,
  Send,
  Sparkles,
  X,
} from "lucide-react";

type ThemeId = "obsidian" | "daylight" | "slate";

const THEMES: Array<{ id: ThemeId; label: string; dot: string }> = [
  { id: "obsidian", label: "Obsidian", dot: "#E94B35" },
  { id: "daylight", label: "Daylight", dot: "#0F766E" },
  { id: "slate", label: "Slate", dot: "#38BDF8" },
];

export function FounderThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("obsidian");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const saved = localStorage.getItem("oneps_theme") as ThemeId | null;
      if (saved && THEMES.some((t) => t.id === saved)) {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const chooseTheme = (next: ThemeId) => {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("oneps_theme", next);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Switch theme"
        aria-expanded={open}
        className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-2xl border border-hairline bg-paper px-3 text-xs font-semibold text-ink transition-all hover:border-coral hover:bg-mist hover:font-bold"
      >
        <Palette className="h-4 w-4 text-coral" aria-hidden="true" />
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: THEMES.find((t) => t.id === theme)?.dot }}
        />
      </button>

      {open && (
        <div
          onMouseLeave={() => setOpen(false)}
          className="shadow-soft absolute right-0 top-full z-50 mt-2 w-40 space-y-1 rounded-2xl border border-hairline-strong bg-paper p-1.5"
        >
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => chooseTheme(t.id)}
              className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs transition-colors hover:bg-mist hover:font-bold ${
                theme === t.id
                  ? "bg-mist font-bold text-coral"
                  : "font-medium text-ink-secondary hover:text-ink"
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: t.dot }}
              />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const founderRoles = [
  {
    id: "architect",
    badge: "Architecture",
    role: "Principal Cloud Architect",
    focus: "Designing multi-region cloud foundations & zero-trust boundaries.",
    accent: "#E94B35",
  },
  {
    id: "iac",
    badge: "Automation",
    role: "Infrastructure Automation Lead",
    focus: "Building modular, reproducible foundations in versioned Terraform.",
    accent: "#10B981",
  },
  {
    id: "security",
    badge: "Security",
    role: "DevSecOps & Security Lead",
    focus: "Embedding keyless OIDC delivery and policy checks into every release.",
    accent: "#F59E0B",
  },
  {
    id: "platform",
    badge: "Platform",
    role: "Platform Engineering Lead",
    focus: "Creating self-service golden paths & TerraFarmer visual tooling.",
    accent: "#06B6D4",
  },
  {
    id: "advisor",
    badge: "Advisory",
    role: "Fractional Technical Advisor",
    focus: "Guiding CTOs and founders on architecture, risk, and cloud economics.",
    accent: "#A855F7",
  },
];

export function FounderInteractiveCard() {
  const [idx, setIdx] = useState(0);
  const current = founderRoles[idx];

  return (
    <button
      type="button"
      onClick={() => setIdx((p) => (p + 1) % founderRoles.length)}
      className="ai-glow-border group w-full cursor-pointer rounded-3xl bg-paper p-6 text-left transition-transform hover:-translate-y-0.5"
      aria-label={`Rotate Sanjeev Singh role (currently ${current.role})`}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className="rounded-full px-3 py-1 text-xs font-bold text-[#0A0B0E]"
          style={{ backgroundColor: current.accent }}
        >
          {current.badge}
        </span>
        <span className="text-xs font-medium text-ink-muted">
          Click to rotate ({idx + 1}/{founderRoles.length})
        </span>
      </div>
      <h3 className="mt-4 text-xl font-bold text-ink">{current.role}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
        {current.focus}
      </p>
      <div className="mt-4 flex gap-1.5">
        {founderRoles.map((r, i) => (
          <span
            key={r.id}
            className="h-1.5 flex-1 rounded-full transition-colors"
            style={{
              backgroundColor: i === idx ? current.accent : "var(--border-strong)",
            }}
          />
        ))}
      </div>
    </button>
  );
}

interface ChatMessage {
  id: string;
  sender: "akshvani" | "user";
  text: string;
  href?: string;
  linkLabel?: string;
}

export function FounderAkshvani() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(1);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
  });

  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const [showIdle, setShowIdle] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "w1",
      sender: "akshvani",
      text: "🙏 Namaste! I'm akshvani. Ask me about Sanjeev Singh's architecture work, TerraFarmer, or how to engage OnePS.",
    },
  ]);

  const clamp = useCallback(
    (left: number, top: number) => {
      const el = containerRef.current;
      const w = el?.offsetWidth ?? (isOpen ? 360 : 175);
      const h = el?.offsetHeight ?? (isOpen ? 460 : 52);
      const pad = 12;
      return {
        left: Math.max(pad, Math.min(left, Math.max(pad, window.innerWidth - w - pad))),
        top: Math.max(pad, Math.min(top, Math.max(pad, window.innerHeight - h - pad))),
      };
    },
    [isOpen]
  );

  useEffect(() => {
    if (isOpen || dismissed) return;
    const t = window.setTimeout(() => setShowIdle(true), 3500);
    return () => window.clearTimeout(t);
  }, [isOpen, dismissed]);

  useEffect(() => {
    if (!showIdle || isOpen || dismissed) return;
    if (typeof window === "undefined" || typeof window.speechSynthesis === "undefined") {
      const fb = globalThis.setTimeout(() => { setShowIdle(false); setDismissed(true); }, 6000);
      return () => globalThis.clearTimeout(fb);
    }
    let done = false;
    let fb: number | null = null;
    const finish = () => {
      if (done) return;
      done = true;
      if (fb !== null) window.clearTimeout(fb);
      setShowIdle(false);
      setDismissed(true);
    };
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance("Namaste! Welcome to Sanjeev Singh's founder site. I am akshvani, how may I help you today?");
    const voices = synth.getVoices();
    const female = voices.find((v) => /neerja|veena|raveena|samantha|karen|victoria|zira|female/i.test(v.name)) || voices[0];
    if (female) u.voice = female;
    u.lang = female?.lang || "en-IN";
    u.pitch = 1.08;
    u.rate = 0.96;
    u.onend = finish;
    u.onerror = () => { fb = window.setTimeout(finish, 5500); };
    synth.speak(u);
    const chk = window.setTimeout(() => { if (!synth.speaking && !done) fb = window.setTimeout(finish, 6000); }, 600);
    return () => {
      done = true;
      window.clearTimeout(chk);
      if (fb !== null) window.clearTimeout(fb);
      try { synth.cancel(); } catch {}
    };
  }, [showIdle, isOpen, dismissed]);

  const replyFor = (q: string): Omit<ChatMessage, "id" | "sender"> => {
    const lower = q.toLowerCase();
    if (lower.includes("terrafarmer") || lower.includes("product")) {
      return {
        text: "TerraFarmer is Sanjeev's visual Cloud-to-Terraform & tfvars studio built for OnePS.",
        href: "https://terrafarmer.oneps.in",
        linkLabel: "Launch TerraFarmer",
      };
    }
    if (lower.includes("oneps") || lower.includes("hire") || lower.includes("contact") || lower.includes("book")) {
      return {
        text: "You can schedule a technical briefing directly with Sanjeev through OnePS.",
        href: "https://oneps.in/contact?intent=discovery-call",
        linkLabel: "Schedule a Briefing on OnePS",
      };
    }
    return {
      text: "Sanjeev Singh leads OnePS (One Point Solutions), designing Azure Landing Zones, Terraform IaC, DevSecOps pipelines, and TerraFarmer.",
      href: "https://oneps.in",
      linkLabel: "Explore OnePS.in",
    };
  };

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const r = replyFor(clean);
    setMessages((p) => [
      ...p,
      { id: `u-${nextIdRef.current++}`, sender: "user", text: clean },
      { id: `a-${nextIdRef.current++}`, sender: "akshvani", ...r },
    ]);
    setInput("");
  };

  const startDrag = (e: React.PointerEvent<HTMLElement>, allowBtn: boolean) => {
    if (e.button !== 0) return;
    if (!allowBtn && (e.target as HTMLElement | null)?.closest("button, input, a")) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const moveDrag = (e: React.PointerEvent<HTMLElement>) => {
    const d = dragRef.current;
    if (!d.active) return;
    if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 5) return;
    d.moved = true;
    setIsDragging(true);
    setPos(clamp(e.clientX - d.offsetX, e.clientY - d.offsetY));
  };

  const stopDrag = (e: React.PointerEvent<HTMLElement>) => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      ref={containerRef}
      style={pos ? { left: `${pos.left}px`, top: `${pos.top}px` } : { right: "20px", bottom: "20px" }}
      className="fixed z-50 flex flex-col items-end"
    >
      {isOpen ? (
        <section className="shadow-soft flex max-h-[min(75vh,32rem)] w-[min(calc(100vw-1.5rem),23rem)] flex-col overflow-hidden rounded-3xl border border-hairline-strong bg-paper text-ink">
          <div
            onPointerDown={(e) => startDrag(e, false)}
            onPointerMove={moveDrag}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
            style={{ touchAction: "none", WebkitUserSelect: "none" }}
            className={`flex shrink-0 select-none items-center justify-between border-b border-hairline bg-mist px-4 py-3 ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald" />
              <span className="text-sm font-bold text-ink">akshvani</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onPointerDown={(e) => startDrag(e, true)}
                onPointerMove={moveDrag}
                onPointerUp={stopDrag}
                aria-label="Drag akshvani"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-paper text-ink-secondary cursor-grab"
              >
                <GripHorizontal className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Minimize akshvani"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-hairline bg-paper text-ink-secondary hover:text-ink"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setDismissed(true);
                }}
                aria-label="Close akshvani"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-hairline bg-paper text-ink-secondary hover:text-coral"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto px-4 py-3">
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    m.sender === "user"
                      ? "rounded-br-sm bg-coral font-medium text-pure-white"
                      : "rounded-bl-sm border border-hairline bg-mist text-ink-secondary"
                  }`}
                >
                  <p>{m.text}</p>
                  {m.href && m.linkLabel && (
                    <a
                      href={m.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 rounded-full border border-hairline-strong bg-paper px-2.5 py-1 text-[11px] font-bold text-emerald hover:border-emerald"
                    >
                      <span>{m.linkLabel}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex shrink-0 flex-wrap gap-1.5 border-t border-hairline bg-paper px-3 py-2">
            {["About TerraFarmer", "Visit OnePS", "Book a briefing"].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="cursor-pointer rounded-full border border-hairline bg-mist px-2.5 py-1 text-[11px] font-medium text-ink-secondary hover:border-coral hover:font-bold hover:text-ink"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex shrink-0 items-center gap-2 border-t border-hairline bg-mist p-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask akshvani…"
              className="min-w-0 flex-1 rounded-full border border-hairline bg-paper px-3.5 py-1.5 text-xs text-ink placeholder:text-ink-muted focus:border-coral focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-coral text-pure-white hover:bg-coral-hover disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </section>
      ) : (
        <div className="flex flex-col items-end gap-2">
          {showIdle && !dismissed && (
            <div className="ai-glow-border relative max-w-[15.5rem] rounded-2xl rounded-br-sm bg-paper p-3 text-ink">
              <button
                type="button"
                onClick={() => {
                  setShowIdle(false);
                  setDismissed(true);
                }}
                aria-label="Dismiss greeting"
                className="absolute top-2 right-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-ink-muted hover:text-ink"
              >
                <X className="h-3 w-3" />
              </button>
              <p className="text-xs font-bold text-ink">🙏 Namaste!</p>
              <p className="mt-0.5 text-[11px] text-ink-secondary">
                How may I help you today?
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowIdle(false);
                  setDismissed(true);
                  setIsOpen(true);
                }}
                className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-full bg-coral px-3 py-1 text-[11px] font-bold text-pure-white hover:bg-coral-hover"
              >
                <span>Continue</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          )}

          <div
            onPointerDown={(e) => startDrag(e, true)}
            onPointerMove={moveDrag}
            onPointerUp={(e) => {
              const moved = dragRef.current.moved;
              stopDrag(e);
              if (!moved) {
                setShowIdle(false);
                setDismissed(true);
                setIsOpen(true);
              }
            }}
            onPointerCancel={stopDrag}
            role="button"
            tabIndex={0}
            style={{ touchAction: "none", WebkitUserSelect: "none" }}
            className={`ai-glow-border flex select-none items-center gap-2.5 rounded-full bg-paper px-4 py-2 text-ink ${
              isDragging ? "cursor-grabbing scale-105" : "cursor-grab"
            }`}
          >
            <Layers className="h-4 w-4 text-emerald" />
            <span className="text-xs font-bold">akshvani</span>
          </div>
        </div>
      )}
    </div>
  );
}
