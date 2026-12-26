import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  FounderAkshvani,
  FounderInteractiveCard,
  FounderThemeSwitcher,
} from "@/components/FounderShellClient";

const visionPillars = [
  {
    title: "The Vision",
    body: "Cloud and AI infrastructure composed from clean, auditable building blocks—never fragile manual clicks or opaque vendor lock-in.",
    accent: "text-coral",
  },
  {
    title: "The Goal",
    body: "Help engineering teams move from ad-hoc cloud setups to zero-trust, self-documenting platforms—while building TerraFarmer in public.",
    accent: "text-emerald",
  },
  {
    title: "The Standard",
    body: "Every architecture must be reproducible from code, observable in production, and simple enough for your own team to own long-term.",
    accent: "text-cyan-ai",
  },
];

const heritageMilestones = [
  {
    period: "4+ Years · Institutional Risk",
    role: "State Bank of India (SBI)",
    summary:
      "Operational rigor in institutional risk management, audit controls, and least-privilege authorization—shaping how I engineer zero-trust cloud systems today.",
  },
  {
    period: "5+ Years · Cloud & DevSecOps",
    role: "Principal Cloud & Platform Architect",
    summary:
      "Architected and automated production cloud infrastructure for PropEdge, CAF Landing Zones, AKS clusters, and Zero-Trust AI Landing Zones.",
  },
  {
    period: "Open Source · AI Reference Memory",
    role: "XERJ Corpus Hub Contributor",
    summary:
      "Selected contributor on XERJ Corpus Hub where terraform-azure-foundation serves as reference memory for autonomous AI coding agents.",
  },
];

const workshopBuilds = [
  {
    title: "TerraFarmer",
    tag: "Visual-to-Terraform Studio",
    desc: "Visual Azure infrastructure designer compiling architecture graphs into dependency-resolved Terraform.",
    url: "https://terrafarmer.oneps.in",
    repoUrl: "https://github.com/sanjiivsingh/terrafarmer",
    image: "/images/terrafarmer-hero.jpg",
  },
  {
    title: "Enterprise AI & Cloud Foundations",
    tag: "Zero-Trust Architecture",
    desc: "Private Azure OpenAI, hub-spoke landing zones, keyless OIDC pipelines, and automated policy guardrails.",
    url: "https://oneps.in/services",
    repoUrl: "https://github.com/sanjiivsingh/azure-enterprise-ai-landing-zone-terraform",
    image: "/images/company-vision.jpg",
  },
];

const principles = [
  "Compose, don't copy-paste.",
  "Security belongs in the flow.",
  "Understand before automating.",
  "Make it observable.",
  "Experiment with intent.",
  "Leave a trail.",
];

export default function FounderPage() {
  return (
    <div className="flex min-h-screen flex-col bg-alabaster text-ink">
      {/* Solid Opaque Header with Bold Hover */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-[var(--header-bg)]">
        <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-3 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-hairline-strong bg-paper text-sm font-bold text-coral">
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

          <nav aria-label="Primary" className="flex items-center gap-2.5 text-sm">
            {[
              { label: "Vision", href: "#vision" },
              { label: "Heritage", href: "#heritage" },
              { label: "Workshop", href: "#workshop" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hidden rounded-2xl border border-hairline bg-paper px-4 py-2 text-sm font-medium text-ink-secondary transition-all hover:-translate-y-0.5 hover:border-coral hover:bg-mist hover:font-bold hover:text-ink md:inline-flex"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://terrafarmer.oneps.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-2xl border border-hairline bg-paper px-4 py-2 text-sm font-medium text-emerald transition-all hover:-translate-y-0.5 hover:border-emerald hover:bg-mist hover:font-bold sm:inline-flex items-center gap-1.5"
            >
              <span>TerraFarmer</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <FounderThemeSwitcher />
            <a
              href="https://oneps.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-2xl bg-coral px-4 py-2 text-sm font-bold text-pure-white transition-colors hover:bg-coral-hover"
            >
              <span>OnePS.in</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="border-b border-hairline py-16 sm:py-22">
          <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald/40 bg-paper px-3.5 py-1.5 text-xs font-bold text-emerald">
                Founder &amp; Principal Architect · OnePS
              </span>
              <h1 className="mt-5 text-[clamp(2.25rem,1.4rem+2.8vw,3.6rem)] font-bold leading-[1.08] text-ink">
                Engineering clarity from institutional risk to cloud scale.
              </h1>
              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
                I&apos;m <strong className="text-ink">Sanjeev Singh</strong>,
                founder of{" "}
                <a
                  href="https://oneps.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-coral hover:underline"
                >
                  OnePS (One Point Solutions)
                </a>{" "}
                and creator of{" "}
                <a
                  href="https://terrafarmer.oneps.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald hover:underline"
                >
                  TerraFarmer
                </a>
                . I help engineering teams build zero-trust cloud foundations and
                automated delivery systems they can own with confidence.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <a
                  href="https://oneps.in/contact?intent=discovery-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-coral px-6 py-2.5 text-sm font-bold text-pure-white transition-colors hover:bg-coral-hover"
                >
                  <span>Schedule a Briefing</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://terrafarmer.oneps.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-hairline-strong bg-paper px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-emerald hover:bg-mist hover:font-bold"
                >
                  <span>Launch TerraFarmer</span>
                  <ArrowUpRight className="h-4 w-4 text-emerald" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="ai-glow-border overflow-hidden rounded-3xl bg-paper p-2.5">
                <img
                  src="/images/founder-studio.jpg"
                  alt="Sanjeev Singh Principal Cloud Architect Studio"
                  className="aspect-video w-full rounded-2xl object-cover"
                />
              </div>
              <FounderInteractiveCard />
            </div>
          </div>
        </section>

        {/* Vision & Goal */}
        <section id="vision" className="border-b border-hairline bg-paper py-16 sm:py-22">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <p className="text-sm font-semibold text-emerald">Vision &amp; Standard</p>
            <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
              Three principles behind every system.
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {visionPillars.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-hairline bg-elevated p-7"
                >
                  <h3 className={`text-xl font-bold ${item.accent}`}>
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Heritage */}
        <section id="heritage" className="border-b border-hairline bg-alabaster py-16 sm:py-22">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-coral">Institutional Heritage</p>
              <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
                Built on banking discipline and cloud-native scale.
              </h2>
              <div className="mt-8 space-y-4">
                {heritageMilestones.map((m) => (
                  <div
                    key={m.role}
                    className="rounded-2xl border border-hairline bg-paper p-5"
                  >
                    <p className="text-xs font-bold text-emerald">{m.period}</p>
                    <h3 className="mt-1 text-lg font-bold text-ink">{m.role}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {m.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-hairline bg-paper p-2.5 shadow-soft">
                <img
                  src="/images/engineering-delivery.jpg"
                  alt="Automated Cloud and DevSecOps Engineering"
                  loading="lazy"
                  className="aspect-video w-full rounded-2xl object-cover"
                />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {principles.map((p) => (
                  <div
                    key={p}
                    className="flex items-center gap-2 rounded-2xl border border-hairline bg-paper px-3.5 py-2.5 text-xs font-semibold text-ink"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Workshop & Products */}
        <section id="workshop" className="bg-paper py-16 sm:py-22">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <p className="text-sm font-semibold text-emerald">Products &amp; Workshop</p>
            <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
              Open-source tools &amp; cloud foundations
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {workshopBuilds.map((b) => (
                <div
                  key={b.title}
                  className="overflow-hidden rounded-3xl border border-hairline bg-elevated p-5"
                >
                  <div className="overflow-hidden rounded-2xl border border-hairline bg-paper p-1.5">
                    <img
                      src={b.image}
                      alt={b.title}
                      loading="lazy"
                      className="aspect-video w-full rounded-xl object-cover"
                    />
                  </div>
                  <div className="mt-5">
                    <span className="rounded-full bg-coral/15 px-3 py-1 text-xs font-bold text-coral">
                      {b.tag}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-ink">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {b.desc}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={b.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-coral px-4 py-2 text-xs font-bold text-pure-white hover:bg-coral-hover"
                      >
                        <span>Launch Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={b.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-paper px-4 py-2 text-xs font-semibold text-ink hover:border-coral hover:font-bold"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-hairline bg-alabaster py-8 text-center text-xs text-ink-muted">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <p>© 2027 Sanjeev Singh · OnePS (One Point Solutions)</p>
          <div className="flex items-center gap-5">
            <a
              href="https://oneps.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink-secondary hover:font-bold hover:text-coral"
            >
              OnePS.in
            </a>
            <a
              href="https://terrafarmer.oneps.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink-secondary hover:font-bold hover:text-emerald"
            >
              TerraFarmer
            </a>
            <a
              href="https://www.linkedin.com/in/sanjiivsingh"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink-secondary hover:font-bold hover:text-ink"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      <FounderAkshvani />
    </div>
  );
}
