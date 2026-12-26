"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { FounderThemeSwitcher } from "@/components/FounderShellClient";

interface SubItem {
  label: string;
  caption: string;
  href: string;
  external?: boolean;
}

interface NavGroup {
  id: string;
  label: string;
  href: string;
  items?: SubItem[];
}

const navGroups: NavGroup[] = [
  {
    id: "journey",
    label: "Journey",
    href: "#heritage",
    items: [
      {
        label: "Institutional Risk (SBI)",
        caption: "4+ years in banking audit & access control",
        href: "#heritage",
      },
      {
        label: "Cloud & AI Architecture",
        caption: "PropEdge, Landing Zones & Zero-Trust GenAI",
        href: "#vision",
      },
      {
        label: "XERJ AI Reference Memory",
        caption: "Open-source Terraform patterns for AI agents",
        href: "#notes",
      },
    ],
  },
  {
    id: "notes",
    label: "Architecture Notes",
    href: "#notes",
    items: [
      {
        label: "Identity Before Tooling",
        caption: "Why Entra ID & VNet boundaries come first",
        href: "#notes",
      },
      {
        label: "Zero-Trust AI Landing Zones",
        caption: "Private OpenAI, APIM & CMK Key Vault",
        href: "#notes",
      },
      {
        label: "Keyless OIDC Delivery",
        caption: "Eliminating static secrets in CI/CD",
        href: "#notes",
      },
    ],
  },
  {
    id: "workshop",
    label: "Workshop",
    href: "#workshop",
    items: [
      {
        label: "TerraFarmer Studio",
        caption: "Visual Cloud-to-Terraform & tfvars product",
        href: "https://terrafarmer.oneps.in",
        external: true,
      },
      {
        label: "OnePS Engineering Practice",
        caption: "Cloud, DevSecOps & Platform Consulting",
        href: "https://oneps.in",
        external: true,
      },
      {
        label: "Schedule a Briefing",
        caption: "Direct architecture review with Sanjeev",
        href: "https://oneps.in/contact?intent=discovery-call",
        external: true,
      },
    ],
  },
];

export function FounderHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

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

        {/* Desktop Solid Opaque Menus & Submenus */}
        <nav aria-label="Primary" className="hidden items-center gap-2 lg:flex">
          {navGroups.map((group) => {
            const isOpen = openMenu === group.id;
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenMenu(group.id)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <div className="group inline-flex items-center gap-1 rounded-2xl border border-hairline bg-paper px-4 py-2 text-sm font-medium text-ink-secondary transition-all hover:-translate-y-0.5 hover:border-coral hover:bg-mist hover:font-bold hover:text-ink">
                  <a
                    href={group.href}
                    onClick={() => setOpenMenu(null)}
                    className="group-hover:font-bold"
                  >
                    {group.label}
                  </a>
                  {group.items && (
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
                  )}
                </div>

                {group.items && isOpen && (
                  <div className="shadow-soft absolute left-0 top-full z-50 mt-2 w-80 space-y-1.5 rounded-2xl border border-hairline-strong bg-paper p-2.5">
                    {group.items.map((sub) =>
                      sub.external ? (
                        <a
                          key={sub.label}
                          href={sub.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-center justify-between rounded-2xl border border-hairline bg-mist px-4 py-2.5 transition-all hover:-translate-y-0.5 hover:border-emerald hover:bg-elevated"
                        >
                          <div>
                            <p className="text-sm font-medium text-ink group-hover:font-bold group-hover:text-emerald">
                              {sub.label}
                            </p>
                            <p className="text-[11px] text-ink-muted">{sub.caption}</p>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-emerald" />
                        </a>
                      ) : (
                        <a
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-center justify-between rounded-2xl border border-hairline bg-mist px-4 py-2.5 transition-all hover:-translate-y-0.5 hover:border-coral hover:bg-elevated"
                        >
                          <div>
                            <p className="text-sm font-medium text-ink group-hover:font-bold group-hover:text-coral">
                              {sub.label}
                            </p>
                            <p className="text-[11px] text-ink-muted">{sub.caption}</p>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-coral" />
                        </a>
                      )
                    )}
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
                <p className="text-xs font-bold uppercase tracking-wider text-emerald">
                  {group.label}
                </p>
                {group.items?.map((sub) => (
                  <a
                    key={sub.label}
                    href={sub.href}
                    target={sub.external ? "_blank" : undefined}
                    rel={sub.external ? "noopener noreferrer" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-hairline bg-mist px-3.5 py-2 text-sm font-medium text-ink hover:border-coral hover:font-bold"
                  >
                    <span>{sub.label}</span>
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
