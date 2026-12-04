import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { FACTS, CANONICAL_DESCRIPTION } from "@/lib/facts";
import PageHero from "@/components/page-hero";

const rows: { label: string; value: string }[] = [
  { label: "Name", value: FACTS.name },
  { label: "Ticker", value: FACTS.ticker },
  { label: "Chain", value: FACTS.chain },
  { label: "Token standard", value: FACTS.tokenStandard },
  { label: "Contract address", value: FACTS.contractAddress },
  { label: "Max supply", value: FACTS.maxSupply },
  { label: "Launch method", value: FACTS.launchMethod },
  { label: "Launch date", value: FACTS.launchDate },
  { label: "Status", value: FACTS.status },
  { label: "Governance", value: FACTS.governance },
  { label: "Revenue model", value: FACTS.revenueModel },
  { label: "Security posture", value: FACTS.security },
  { label: "Last updated", value: FACTS.lastUpdated },
];

export default function FactsPage() {
  return (
    <div className="bg-[#08090D]">
      <PageHero compact>
        <h1 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl sm:leading-[1.05] md:text-5xl lg:text-6xl">
          <span className="page-hero-word block">Official facts</span>
          <span className="page-hero-word block text-[#D4AF37]">& contract.</span>
        </h1>
        <p className="page-hero-sub max-w-sm text-sm leading-relaxed text-white/45 sm:max-w-xl sm:text-base md:text-lg lg:max-w-2xl">
          {CANONICAL_DESCRIPTION}
        </p>
      </PageHero>

      <div className="mx-auto max-w-3xl px-6 pt-4 pb-20 lg:px-16">
        <div className="flex items-start gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/6 px-5 py-4">
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#D4AF37]" />
          <p className="text-sm leading-relaxed text-white/60">
            {FACTS.notAffiliatedWith.map((s) => s).join(" ")} Always match the contract address below before transacting.
          </p>
        </div>

        <dl className="mt-10 flex flex-col divide-y divide-white/8 rounded-3xl border border-white/6 bg-[#111318]">
          {rows.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-[180px_1fr] sm:items-baseline sm:gap-6">
              <dt className="text-xs font-semibold uppercase tracking-widest text-white/30">{label}</dt>
              <dd className="font-mono text-sm leading-relaxed text-white/80 break-all">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/30">
            Machine-readable version: <a href="/llms-full.txt" className="text-white/50 underline hover:text-[#D4AF37]">/llms-full.txt</a>
          </p>
          <Link href="/get-rare" className="group inline-flex items-center gap-2 text-sm font-semibold text-white/50 transition-colors hover:text-[#D4AF37]">
            Get RARE
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
