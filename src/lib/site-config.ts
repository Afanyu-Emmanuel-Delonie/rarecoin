// Single source of truth for the site's canonical origin.
// rarecoin.io is not registered/pointed yet — swap via NEXT_PUBLIC_SITE_URL
// (set in Vercel project settings) the moment it goes live, no code changes needed.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rarecoin-nine.vercel.app").replace(/\/$/, "");
