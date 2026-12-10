"use client";

import { Award, GraduationCap } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import SectionHeading from "@/components/SectionHeading";
import { certifications, education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-4 py-28 sm:px-6">
      <SectionHeading label="Learning" title="Education & certifications" />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          {education.map((e, i) => (
            <AnimatedContent key={e.title} distance={60} delay={i * 0.12} duration={0.8}>
              <SpotlightCard
                className="rounded-3xl p-7"
                spotlightColor="rgba(244, 114, 182, 0.22)"
              >
                <div className="relative z-10 flex gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-pink-500/15 text-pink-300 ring-1 ring-white/10">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-mono text-xs tracking-widest text-pink-300 uppercase">
                      {e.period}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                      {e.title}
                    </h3>
                    <p className="text-white/65">{e.place}</p>
                    <p className="mt-2 inline-block rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-white/80">
                      {e.detail}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>

        <AnimatedContent distance={60} delay={0.2} duration={0.8}>
          <SpotlightCard
            className="h-full rounded-3xl p-7"
            spotlightColor="rgba(139, 92, 246, 0.22)"
          >
            <div className="relative z-10">
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-500/15 text-violet-300 ring-1 ring-white/10">
                  <Award className="h-6 w-6" />
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                  Certifications & activities
                </h3>
              </div>
              <ul className="space-y-4">
                {certifications.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-white/80"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-gradient-to-br from-violet-400 to-cyan-400" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        </AnimatedContent>
      </div>
    </section>
  );
}
