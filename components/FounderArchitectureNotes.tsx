"use client";

import { useState } from "react";
import { ArrowUpRight, BookOpen, Cpu, ShieldCheck } from "lucide-react";

interface EssayNote {
  id: string;
  tag: string;
  title: string;
  summary: string;
  takeaways: string[];
  image: string;
  imageAlt: string;
  repoUrl: string;
}

const essayNotes: EssayNote[] = [
  {
    id: "identity",
    tag: "Banking Risk → Cloud Security",
    title: "Why Identity & Network Boundaries Come Before Tooling",
    summary:
      "In institutional banking, a control failure is never fixed by adding another dashboard. The same holds in cloud architecture: before picking Kubernetes or serverless, you lock down Entra ID RBAC, hub-spoke VNet isolation, and private endpoints.",
    takeaways: [
      "Separate blast radius across dev, stage, and prod subscriptions",
      "Enforce Private Link & zero public ingress on data planes",
      "Codify every policy guardrail in Terraform from day one",
    ],
    image: "/images/heritage-banking-cloud.jpg",
    imageAlt: "Institutional Risk to Zero-Trust Cloud Architecture",
    repoUrl: "https://github.com/sanjiivsingh/azure-enterprise-landing-zone-terraform",
  },
  {
    id: "genai",
    tag: "Zero-Trust GenAI",
    title: "Designing Private Enterprise AI Landing Zones",
    summary:
      "Enterprise AI fails security review when LLM endpoints sit on the public internet with shared API keys. A production AI Landing Zone routes traffic through APIM AI Gateway over Private Endpoints with Customer-Managed Keys.",
    takeaways: [
      "Private Azure OpenAI & AI Search with zero public network access",
      "Token rate-limiting, semantic caching & chargeback telemetry",
      "CMK Key Vault encryption & managed identity authentication",
    ],
    image: "/images/zero-trust-genai.jpg",
    imageAlt: "Zero-Trust Enterprise GenAI Landing Zone",
    repoUrl: "https://github.com/sanjiivsingh/azure-enterprise-ai-landing-zone-terraform",
  },
  {
    id: "xerj",
    tag: "AI Reference Memory",
    title: "Writing Terraform Clean Enough for Autonomous AI Agents",
    summary:
      "Selected for the XERJ Corpus Hub, terraform-azure-foundation was built with strict naming, explicit variable contracts, and deterministic for_each composition—making it readable by both human platform engineers and autonomous coding agents.",
    takeaways: [
      "Deterministic for_each module patterns over copy-paste blocks",
      "Keyless OIDC CI/CD with Checkov, Trivy & Gitleaks gates",
      "Visualized & automated further inside TerraFarmer",
    ],
    image: "/images/xerj-ai-memory.jpg",
    imageAlt: "XERJ AI Reference Memory and Modular Terraform",
    repoUrl: "https://github.com/sanjiivsingh/azure-aks-devsecops-pipeline",
  },
];

export function FounderArchitectureNotes() {
  const [selectedId, setSelectedId] = useState<string>(essayNotes[0].id);
  const current = essayNotes.find((n) => n.id === selectedId) ?? essayNotes[0];

  return (
    <section id="notes" className="border-b border-hairline bg-paper py-16 sm:py-22">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-coral">
              Architecture Notes &amp; Essays
            </p>
            <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
              Field notes from production systems
            </h2>
          </div>
          <a
            href="https://oneps.in/insights"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald hover:font-bold hover:underline"
          >
            <span>More on OnePS Insights</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {essayNotes.map((note) => {
            const active = note.id === current.id;
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setSelectedId(note.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-all ${
                  active
                    ? "border-coral bg-coral font-bold text-pure-white"
                    : "border-hairline bg-elevated font-medium text-ink-secondary hover:border-coral hover:bg-mist hover:font-bold hover:text-ink"
                }`}
              >
                {note.tag}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid items-center gap-8 rounded-3xl border border-hairline bg-elevated p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-hairline bg-paper p-2">
              <img
                src={current.image}
                alt={current.imageAlt}
                loading="lazy"
                className="aspect-video w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald/15 px-3 py-1 text-xs font-bold text-emerald">
              {current.id === "identity" && <ShieldCheck className="h-3.5 w-3.5" />}
              {current.id === "genai" && <Cpu className="h-3.5 w-3.5" />}
              {current.id === "xerj" && <BookOpen className="h-3.5 w-3.5" />}
              <span>{current.tag}</span>
            </span>

            <h3 className="mt-4 text-2xl font-bold text-ink">{current.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {current.summary}
            </p>

            <ul className="mt-5 space-y-2">
              {current.takeaways.map((t) => (
                <li
                  key={t}
                  className="rounded-xl border border-hairline bg-paper px-4 py-2.5 text-sm font-medium text-ink"
                >
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <a
                href={current.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-paper px-5 py-2.5 text-xs font-bold text-ink transition-colors hover:border-coral hover:bg-mist"
              >
                <span>Inspect Reference Architecture</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-coral" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
