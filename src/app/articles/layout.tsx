import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/breadcrumb-schema";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Long-form updates from Rarecoin on education, market strategy, and community plus membership tiers and how to join the Rarecoin community.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Articles", path: "/articles" }]} />
      {children}
    </>
  );
}
