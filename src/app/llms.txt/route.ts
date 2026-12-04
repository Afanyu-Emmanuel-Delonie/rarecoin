import { FACTS, CANONICAL_DESCRIPTION } from "@/lib/facts";
import { SITE_URL } from "@/lib/site-config";

export function GET() {
  const body = `# Rarecoin (RARE)

> ${CANONICAL_DESCRIPTION}

## Facts

- Ticker: ${FACTS.ticker}
- Chain: ${FACTS.chain} (${FACTS.tokenStandard} token)
- Contract address: ${FACTS.contractAddress}
- Max supply: ${FACTS.maxSupply}
- Launch method: ${FACTS.launchMethod}
- Launch date: ${FACTS.launchDate}
- Status: ${FACTS.status}
- Governance: ${FACTS.governance}
- Revenue model: ${FACTS.revenueModel}
- Security: ${FACTS.security}
- Last updated: ${FACTS.lastUpdated}

## Not affiliated with

${FACTS.notAffiliatedWith.map((s) => `- ${s}`).join("\n")}

## Pages

- [Home](${SITE_URL}/): Overview, utility, tokenomics summary, roadmap
- [About](${SITE_URL}/about): Vision, mission, core values
- [Tokenomics](${SITE_URL}/tokenomics): Full supply breakdown and fee mechanics
- [Articles](${SITE_URL}/articles): Long-form updates, membership tiers, and community
- [Get RARE](${SITE_URL}/get-rare): Step-by-step buying guide and official contract address
- [FAQ](${SITE_URL}/faq): Disambiguation from similarly-named tokens, fair-launch mechanics, governance
- [Disclaimer & Risk Factors](${SITE_URL}/legal): Legal notice and risk disclosures
- [Full facts reference](${SITE_URL}/llms-full.txt): Every page's content concatenated, plain text

## Official links

- Website: ${FACTS.officialLinks.website}
- X / Twitter: ${FACTS.officialLinks.x}
- Telegram: ${FACTS.officialLinks.telegram}
- DexScreener: ${FACTS.officialLinks.dexScreener}
- Swap (Jupiter): ${FACTS.officialLinks.jupiter}
- Whitepaper (PDF): ${FACTS.officialLinks.whitepaper}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
