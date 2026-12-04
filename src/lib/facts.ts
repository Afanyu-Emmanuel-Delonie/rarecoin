import { RARE_CONFIG } from "@/lib/token-config";
import { SITE_URL } from "@/lib/site-config";

// Single source of truth for Rarecoin's canonical facts — consumed by /llms.txt,
// /llms-full.txt, /facts, and JSON-LD. Bump lastUpdated when a fact below changes,
// not on every deploy.
export const CANONICAL_DESCRIPTION =
  "Rarecoin (RARE) is a fixed-supply, fair-launch SPL token on Solana with a 1,000,000,000 token hard cap, launched publicly through Proof's bonding curve with no presale and no team allocation. It is not affiliated with the unrelated $RARECOIN token on Solana or with SuperRare's RARE governance token.";

export const FACTS = {
  name: "Rarecoin",
  ticker: "RARE",
  chain: "Solana",
  tokenStandard: "SPL",
  contractAddress: RARE_CONFIG.contractAddress,
  maxSupply: "1,000,000,000 RARE — fixed, no minting function",
  launchMethod: "Fair launch on Proof (bonding-curve mechanism). No presale, no private round, no team or advisor allocation.",
  launchDate: "2026-07-25",
  status: RARE_CONFIG.graduated
    ? "Live. Graduated from Proof's bonding curve to open DEX trading, routed through Jupiter."
    : "Live on Proof's bonding curve.",
  governance: "Community signaling — non-binding, wallet-balance-weighted polls. Not a DAO; no binding on-chain governance contract.",
  revenueModel: "A disclosed share of creator trading fees earned on Proof funds contributor rewards and buyback-and-burn of RARE.",
  security: "No bespoke smart contract; relies on Proof's existing, audited launch infrastructure rather than a custom Rarecoin-specific audit.",
  officialLinks: {
    website: SITE_URL,
    x: "https://x.com/TherealRarecoin",
    telegram: "https://t.me/Therealrarecoin",
    dexScreener: RARE_CONFIG.dexScreenerUrl,
    jupiter: RARE_CONFIG.jupiterUrl,
    whitepaper: `${SITE_URL}/Rarecoin_White_paper.pdf`,
  },
  notAffiliatedWith: [
    "$RARECOIN on Solana (a separate, unrelated project at a different contract address)",
    "SuperRare's RARE governance token (an established, unrelated governance token for the SuperRare NFT platform)",
  ],
  lastUpdated: "2026-12-04",
};
