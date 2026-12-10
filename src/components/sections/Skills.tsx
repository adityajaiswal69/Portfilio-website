"use client";

import { Bot, Boxes, Code2, Database, Layout, Plug, Server } from "lucide-react";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SectionHeading from "@/components/SectionHeading";
import { marquee, skills } from "@/data/portfolio";

const icons = {
  Languages: Code2,
  Frontend: Layout,
  Backend: Server,
  Databases: Database,
  "AI / LLM": Bot,
  Integrations: Plug,
  "DevOps & Tools": Boxes,
} as const;

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mb-20 select-none">
        <ScrollVelocity
          texts={[marquee.join("  ✦  "), "Ship it  ✦  Scale it  ✦  Make it delightful"]}
          velocity={60}
          className="px-4 font-[family-name:var(--font-display)] text-4xl font-bold text-white/90 sm:text-6xl"
          outlineAlternate
          fadeEdges
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading label="Toolbox" title="Skills & technologies" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => {
            const Icon = icons[s.group as keyof typeof icons] ?? Code2;
            return (
              <AnimatedContent
                key={s.group}
                distance={60}
                delay={(i % 3) * 0.1}
                duration={0.8}
                className={s.group === "Backend" ? "lg:row-span-2" : ""}
              >
                <SpotlightCard
                  className="h-full rounded-3xl p-6"
                  spotlightColor="rgba(139, 92, 246, 0.25)"
                >
                  <div className="relative z-10">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-600/30 to-cyan-500/20 text-cyan-300 ring-1 ring-white/10">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                        {s.group}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {s.items.map((it) => (
                        <span
                          key={it}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-white/80 transition hover:border-violet-400/60 hover:bg-violet-500/10 hover:text-white"
                        >
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
