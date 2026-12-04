"use client";

import ScrollAnimations from "@/components/scroll-animations";
import PageHero from "@/components/page-hero";
import Articles from "@/components/articles";
import Community from "@/components/community";

export default function ArticlesPage() {
  return (
    <div className="bg-[#08090D]">
      <ScrollAnimations />

      <PageHero compact>
        <h1 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl sm:leading-[1.05] md:text-5xl lg:text-6xl">
          <span className="page-hero-word block">Notes from the desk.</span>
          <span className="page-hero-word block text-[#D4AF37]">A community to join.</span>
        </h1>
        <p className="page-hero-sub max-w-sm text-sm leading-relaxed text-white/45 sm:max-w-xl sm:text-base md:text-lg lg:max-w-2xl">
          Long-form updates on where Rarecoin is headed plus everything about joining and participating in the community.
        </p>
      </PageHero>

      <Articles />
      <Community />
    </div>
  );
}
