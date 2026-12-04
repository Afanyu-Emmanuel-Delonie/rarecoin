import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Official Facts & Contract Address",
  description:
    "Rarecoin (RARE) official facts: ticker, chain, contract address, fixed supply, launch method, official links, and last-updated date. The canonical reference for verifying you're looking at the real Rarecoin.",
  alternates: { canonical: "/facts" },
};

export default function FactsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Facts", path: "/facts" }]} />
      {children}
    </>
  );
}
