"use client";

import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  Compass,
  Cpu,
  KeyRound,
  Layers,
  Menu,
  Network,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { FounderThemeSwitcher } from "@/components/FounderShellClient";

interface SubItem {
  label: string;
  caption: string;
  href: string;
  external?: boolean;
  icon: "shield" | "cloud" | "cpu" | "key" | "network" | "layers" | "briefcase";
}

interface NavGroup {
  id: string;
  label: string;
  href: string;
  icon: "compass" | "book" | "wrench";
  items: SubItem[];
}

const navGroups: NavGroup[] = [
  {
    id: "journey",
    label: "Journey",
    href: "#heritage",
    icon: "compass",
    items: [
      {
        label: "Banking Risk",
        caption: "4+ yrs SBI audit & control",
        href: "#heritage",
        icon: "shield",
      },
      {
        label: "Cloud & AI",
        caption: "Landing Zones & PropEdge",
        href: "#vision",
        icon: "cloud",
      },
      {
        label: "XERJ Memory",
        caption: "Terraform for AI agents",
        href: "#notes",
        icon: "cpu",
      },
    ],
  },
  {
    id: "notes",
    label: "Notes",
    href: "#notes",
    icon: "book",
    items: [
      {
        label: "Identity First",
        caption: "Entra ID & VNet isolation",
        href: "#notes",
        icon: "shield",
      },
      {
        label: "Zero-Trust AI",
        caption: "Private OpenAI & CMK",
        href: "#notes",
        icon: "cpu",
      },
      {
        label: "Keyless OIDC",
        caption: "Zero static CI/CD secrets",
        href: "#notes",
        icon: "key",
      },
    ],
  },
  {
    id: "workshop",
    label: "Workshop",
    href: "#workshop",
    icon: "wrench",
    items: [
      {
        label: "TerraFarmer",
        caption: "Visual Cloud-to-Terraform",
        href: "https://terrafarmer.oneps.in",
        external: true,
        icon: "network",
      },
      {
        label: "OnePS Practice",
        caption: "Cloud & DevSecOps studio",
        href: "https://oneps.in",
        external: true,
        icon: "layers",
      },
      {
        label: "Book Briefing",
        caption: "Direct call with Sanjeev",
        href: "https://oneps.in/contact?intent=discovery-call",
        external: true,
        icon: "briefcase",
      },
    ],
  },
];

function TopIcon({ icon }: { icon: NavGroup["icon"] }) {
  const cls = "h-3.5 w-3.5 shrink-0";
  if (icon === "compass") return <Compass className={cls} aria-hidden="true" />;
  if (icon === "book") return <BookOpen className={cls} aria-hidden="true" />;
  return <Wrench className={cls} aria-hidden="true" />;
}

function SubIcon({ icon }: { icon: SubItem["icon"] }) {
  const cls = "h-4 w-4";
  if (icon === "shield") return <ShieldCheck className={cls} aria-hidden="true" />;
  if (icon === "cpu") return <Cpu className={cls} aria-hidden="true" />;
  if (icon === "key") return <KeyRound className={cls} aria-hidden="true" />;
  if (icon === "network") return <Network className={cls} aria-hidden="true" />;
  if (icon === "layers") return <Layers className={cls} aria-hidden="true" />;
  if (icon === "briefcase") return <Briefcase className={cls} aria-hidden="true" />;
  return <Sparkles className={cls} aria-hidden="true" />;
}

export function FounderHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const openGroup = (id: string) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(id);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
      closeTimerRef.current = null;
    }, 160);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-[var(--header-bg)]">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3 text-left">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-hairline-strong bg-paper text-sm font-bold text-coral">
            SS
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold text-ink">
              Sanjeev <span className="text-coral">Singh</span>
            </span>
            <span className="text-[11px] font-medium text-ink-muted">
              Founder · OnePS
            </span>
          </span>
        </a>

        {/* Desktop Menus & Submenus with Continuous Hover Bridge */}
        <nav aria-label="Primary" className="hidden items-center gap-2 lg:flex">
          {navGroups.map((group) => {
            const isOpen = openMenu === group.id;
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => openGroup(group.id)}
                onMouseLeave={scheduleClose}
              >
                <div className="group inline-flex items-center gap-1.5 rounded-2xl border border-hairline bg-paper px-3.5 py-2 text-sm font-medium text-ink-secondary transition-all hover:-translate-y-0.5 hover:border-coral hover:bg-mist hover:font-bold hover:text-ink">
                  <a
                    href={group.href}
                    onClick={() => setOpenMenu(null)}
                    className="inline-flex items-center gap-1.5 group-hover:font-bold"
                  >
                    <TopIcon icon={group.icon} />
                    <span>{group.label}</span>
                  </a>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`Toggle ${group.label} submenu`}
                    onClick={() => setOpenMenu(isOpen ? null : group.id)}
                    className="inline-flex h-5 w-5 cursor-pointer items-center justify-center opacity-80"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {isOpen && (
                  <div
                    onMouseEnter={() => openGroup(group.id)}
                    onMouseLeave={scheduleClose}
                    className="absolute left-0 top-full z-50 w-76 pt-2"
                  >
                    <div className="shadow-soft space-y-1.5 rounded-2xl border border-hairline-strong bg-paper p-2.5">
                      {group.items.map((sub) =>
                        sub.external ? (
                          <a
                            key={sub.label}
                            href={sub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpenMenu(null)}
                            className="group flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-mist px-3.5 py-2.5 transition-all hover:-translate-y-0.5 hover:border-emerald hover:bg-elevated"
                          >
                            <div className="flex items-center gap-3">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-hairline bg-paper text-emerald">
                                <SubIcon icon={sub.icon} />
                              </span>
                              <div>
                                <p className="text-sm font-medium text-ink group-hover:font-bold group-hover:text-emerald">
                                  {sub.label}
                                </p>
                                <p className="text-[11px] text-ink-muted">{sub.caption}</p>
                              </div>
                            </div>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-emerald" />
                          </a>
                        ) : (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setOpenMenu(null)}
                            className="group flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-mist px-3.5 py-2.5 transition-all hover:-translate-y-0.5 hover:border-coral hover:bg-elevated"
                          >
                            <div className="flex items-center gap-3">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-hairline bg-paper text-coral">
                                <SubIcon icon={sub.icon} />
                              </span>
                              <div>
                                <p className="text-sm font-medium text-ink group-hover:font-bold group-hover:text-coral">
                                  {sub.label}
                                </p>
                                <p className="text-[11px] text-ink-muted">{sub.caption}</p>
                              </div>
                            </div>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-coral" />
                          </a>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <FounderThemeSwitcher />
          <a
            href="https://oneps.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-2xl bg-coral px-4 py-2 text-sm font-bold text-pure-white transition-colors hover:bg-coral-hover sm:inline-flex"
          >
            <span>OnePS.in</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle mobile menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border border-hairline bg-paper text-ink hover:border-coral hover:bg-mist lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-hairline bg-paper px-5 py-4 lg:hidden">
          <div className="space-y-3">
            {navGroups.map((group) => (
              <div key={group.id} className="space-y-1.5">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald">
                  <TopIcon icon={group.icon} />
                  <span>{group.label}</span>
                </p>
                {group.items.map((sub) => (
                  <a
                    key={sub.label}
                    href={sub.href}
                    target={sub.external ? "_blank" : undefined}
                    rel={sub.external ? "noopener noreferrer" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-hairline bg-mist px-3.5 py-2 text-sm font-medium text-ink hover:border-coral hover:font-bold"
                  >
                    <span className="flex items-center gap-2">
                      <SubIcon icon={sub.icon} />
                      <span>{sub.label}</span>
                    </span>
                    {sub.external ? (
                      <ArrowUpRight className="h-3.5 w-3.5 text-emerald" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5 text-coral" />
                    )}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
