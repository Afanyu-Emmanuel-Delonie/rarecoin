"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Newspaper } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const articles = [
  {
    date: "Nov 28, 2026",
    title: "What's In For The Next 90 Days",
    desc: "The next chapter of Rarecoin: education, awareness and strategic marketing. A breakdown of our 90-day plan weekly educational content, 3-5 marketing posts a week, live Q&A sessions, and the targets we're holding ourselves to.",
    href: "https://x.com/TherealRarecoin/status/2126545868828610799",
  },
  {
    date: "Nov 19, 2026",
    title: "Why Is Everyone Talking About Rarecoin?",
    desc: "Understanding resistance, market pressure and the responsibility of building. Not every sell-off is an attack, not every critic is an enemy here's how we think about competition, scepticism and market noise without losing focus.",
    href: "https://x.com/TherealRarecoin/status/2123367853323870342",
  },
  {
    date: "Nov 18, 2026",
    title: "Look Beyond The Chart",
    desc: "The Rarecoin identity: more than a token, a community, a vision. The five pillars we're building around scarcity, community, transparency, consistency and long-term vision and what 'Built to Last' actually means in practice.",
    href: "https://x.com/TherealRarecoin/status/2123000127501869422",
  },
  {
    date: "Nov 13, 2026",
    title: "What Exactly Is Rarecoin?",
    desc: "A story of scarcity, community, belief and the courage to build. What Rarecoin is, the problems we see in the wider memecoin space, and why we think a community that builds beyond the launch hype is worth paying attention to.",
    href: "https://x.com/TherealRarecoin/status/2121310114871431592",
  },
];

export default function Articles() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".art-heading", { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: ".art-heading", start: "top 85%" } });
      gsap.fromTo(".art-card",    { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".art-card", start: "top 85%" } });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} id="articles" className="scroll-mt-24 bg-[#08090D]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-16">
        <div className="flex flex-col gap-16">
          <div className="art-heading flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">Articles</span>
            <h2 className="font-heading text-4xl font-bold text-white md:text-5xl">From the RARE desk.</h2>
            <p className="max-w-xl text-sm leading-relaxed text-white/40">
              Longer-form notes on where Rarecoin is headed, how we think about the market, and what we&rsquo;re building toward.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {articles.map(({ date, title, desc, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="art-card group flex flex-col gap-4 rounded-3xl bg-[#111318] border border-white/6 p-8 transition-all hover:border-[#D4AF37]/30 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D4AF37]/10">
                    <Newspaper size={20} className="text-[#D4AF37]" strokeWidth={1.75} />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/30">{date}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-heading text-xl font-bold text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-white/45">{desc}</p>
                </div>
                <span className="mt-auto flex items-center gap-1.5 text-sm font-semibold text-[#D4AF37]">
                  Read on X
                  <ArrowRight size={15} className="transition-all group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
