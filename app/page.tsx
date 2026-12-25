import Image from "next/image";
import { ArrowUpRight, ArrowRight, CheckCircle2 } from "lucide-react";

const visionPillars = [
  {
    index: "01",
    title: "The Vision",
    body: "A world where cloud and AI infrastructure is composed from clean, auditable building blocks—never fragile manual clicks or opaque vendor lock-in.",
  },
  {
    index: "02",
    title: "The Goal",
    body: "Help engineering teams worldwide move from ad-hoc cloud setups to zero-trust, self-documenting platforms—while building open-source tools like TerraFarmer in public.",
  },
  {
    index: "03",
    title: "The Standard",
    body: "Every architecture must be reproducible from code, observable in production, and simple enough for the client's own team to own long-term.",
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
      "Architected and automated production cloud infrastructure for PropEdge (US futures proprietary trading platform), CAF Landing Zones, AKS clusters, and Zero-Trust AI Landing Zones.",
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
    url: "https://github.com/sanjiivsingh/terrafarmer",
    onepsUrl: "https://oneps.in/work/terrafarmer",
  },
  {
    title: "Enterprise AI Landing Zone",
    tag: "Zero-Trust GenAI",
    desc: "Private Azure OpenAI, APIM AI Gateway, AI Search vector RAG, and CMK Key Vault encryption.",
    url: "https://github.com/sanjiivsingh/azure-enterprise-ai-landing-zone-terraform",
    onepsUrl: "https://oneps.in/work/enterprise-ai-landing-zone",
  },
  {
    title: "Azure Enterprise Landing Zone",
    tag: "CAF Hub & Spoke",
    desc: "Hub-and-spoke networking, Azure Firewall Standard, UDR forced tunneling, and policy guardrails.",
    url: "https://github.com/sanjiivsingh/azure-enterprise-landing-zone-terraform",
    onepsUrl: "https://oneps.in/work/azure-enterprise-landing-zone",
  },
  {
    title: "AKS DevSecOps Pipeline",
    tag: "Shift-Left Delivery",
    desc: "Passwordless OIDC CI/CD with Checkov, Trivy, Gitleaks, and production AKS deployment gates.",
    url: "https://github.com/sanjiivsingh/azure-aks-devsecops-pipeline",
    onepsUrl: "https://oneps.in/work/aks-devsecops-pipeline",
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
    <div className="flex min-h-screen flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink"
          >
            SANJEEV SINGH <span className="text-coral">/ ONEPS FOUNDER</span>
          </a>
          <nav aria-label="Primary" className="flex items-center gap-5 text-sm">
            <a href="#vision" className="hidden text-ink-secondary hover:text-ink sm:inline">
              Vision &amp; Goal
            </a>
            <a href="#heritage" className="hidden text-ink-secondary hover:text-ink sm:inline">
              Heritage
            </a>
            <a href="#workshop" className="hidden text-ink-secondary hover:text-ink sm:inline">
              Workshop
            </a>
            <a
              href="https://oneps.in"
              className="inline-flex items-center gap-1.5 border border-ink bg-charcoal px-4 py-2 text-xs font-medium text-pure-white transition-colors hover:border-coral hover:bg-coral"
            >
              <span>Visit OnePS</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="bg-arch-grid border-b border-hairline py-16 sm:py-24">
          <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-coral">
                FOUNDER &amp; PRINCIPAL ARCHITECT // ONE POINT SOLUTIONS
              </p>
              <h1 className="mt-4 font-serif text-[clamp(2.5rem,1.5rem+3.6vw,4.25rem)] leading-[1.05] text-ink">
                Building systems that{" "}
                <span className="italic text-coral">outlast complexity.</span>
              </h1>
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
                I&apos;m <strong>Sanjeev Singh</strong>—founder of{" "}
                <a
                  href="https://oneps.in"
                  className="font-medium text-ink underline decoration-coral underline-offset-4"
                >
                  OnePS (One Point Solutions)
                </a>
                . I architect zero-trust Azure &amp; Enterprise AI foundations,
                modular Terraform systems, and shift-left DevSecOps pipelines.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://oneps.in/contact"
                  className="inline-flex min-h-[48px] items-center gap-2 border border-ink bg-charcoal px-6 py-3 text-sm font-medium text-pure-white transition-colors hover:border-coral hover:bg-coral"
                >
                  <span>Work With OnePS</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/sanjiivsingh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 border border-hairline-strong bg-pure-white px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  <span>GitHub Workshop</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 font-mono text-xs text-ink-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-coral" aria-hidden="true" />
                  10+ Years IT &amp; Risk Heritage
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-coral" aria-hidden="true" />
                  XERJ Corpus Hub Contributor
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[360px] border border-hairline bg-pure-white p-4">
                <Image
                  src="/profile.png"
                  alt="Sanjeev Singh — Founder of OnePS"
                  width={400}
                  height={400}
                  priority
                  className="h-auto w-full object-cover"
                />
                <div className="mt-3 flex items-center justify-between border-t border-hairline pt-3 font-mono text-[11px] text-ink-muted">
                  <span>SANJEEV SINGH</span>
                  <span className="text-coral">GURUGRAM · GLOBAL</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Goal */}
        <section id="vision" className="border-b border-hairline bg-pure-white py-20">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-coral">
              01 / Founder Vision &amp; Goal
            </span>
            <h2 className="mt-3 max-w-2xl font-serif text-[clamp(2rem,1.4rem+2.2vw,3rem)] leading-[1.08] text-ink">
              Why OnePS exists and where we are building toward.
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {visionPillars.map((item) => (
                <div
                  key={item.index}
                  className="border border-hairline bg-ivory p-7"
                >
                  <span className="font-mono text-xs font-semibold text-coral">
                    {item.index}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-ink">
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

        {/* Institutional Heritage */}
        <section id="heritage" className="border-b border-hairline bg-ivory py-20">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-coral">
              02 / Heritage &amp; Trajectory
            </span>
            <h2 className="mt-3 max-w-2xl font-serif text-[clamp(2rem,1.4rem+2.2vw,3rem)] leading-[1.08] text-ink">
              Institutional banking rigor meets cloud-native engineering.
            </h2>

            <div className="mt-12 divide-y divide-hairline border-y border-hairline bg-pure-white">
              {heritageMilestones.map((m) => (
                <div
                  key={m.role}
                  className="grid gap-4 p-7 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-xs text-coral sm:col-span-3">
                    {m.period}
                  </span>
                  <h3 className="text-lg font-semibold text-ink sm:col-span-4">
                    {m.role}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary sm:col-span-5">
                    {m.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* 6 Engineering Principles */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {principles.map((p, idx) => (
                <div
                  key={p}
                  className="border border-hairline bg-pure-white p-5"
                >
                  <span className="font-mono text-xs text-coral">
                    0{idx + 1}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-ink">{p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workshop */}
        <section id="workshop" className="border-b border-hairline bg-charcoal py-20 text-ivory">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-coral">
                  03 / Open-Source Workshop
                </span>
                <h2 className="mt-3 font-serif text-[clamp(2rem,1.4rem+2.2vw,3rem)] leading-[1.08] text-pure-white">
                  Systems built in the open.
                </h2>
              </div>
              <a
                href="https://oneps.in/work"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-pure-white underline decoration-white/30 underline-offset-4 hover:text-coral"
              >
                <span>View on OnePS</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {workshopBuilds.map((b) => (
                <div
                  key={b.title}
                  className="flex flex-col justify-between border border-white/15 bg-carbon p-7"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-coral">
                      {b.tag}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold text-pure-white">
                      {b.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                      {b.desc}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs">
                    <a
                      href={b.onepsUrl}
                      className="inline-flex items-center gap-1 text-pure-white hover:text-coral"
                    >
                      <span>Architecture Brief</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={b.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-400 hover:text-pure-white"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-pure-white py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-8">
          <p>
            Sanjeev Singh — Founder,{" "}
            <a href="https://oneps.in" className="text-ink underline">
              OnePS (One Point Solutions)
            </a>
          </p>
          <div className="flex items-center gap-6 font-mono">
            <a href="mailto:sanjeevsinghred@gmail.com" className="hover:text-ink">
              sanjeevsinghred@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/sanjiivsingh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/sanjiivsingh"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
