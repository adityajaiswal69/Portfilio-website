"use client";

import { Briefcase, MapPin } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-4 py-28 sm:px-6">
      <SectionHeading label="Experience" title="Where I've shipped" />

      <div className="relative">
        <div className="absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b from-violet-500 via-cyan-400 to-transparent md:left-1/2" />

        <div className="flex flex-col gap-14">
          {experience.map((job, i) => {
            const right = i % 2 === 1;
            return (
              <div
                key={job.company}
                className={`relative grid gap-6 pl-14 md:grid-cols-2 md:pl-0 ${right ? "" : ""}`}
              >
                <span className="absolute top-6 left-[11px] z-10 grid h-[18px] w-[18px] place-items-center rounded-full bg-background ring-2 ring-cyan-400 md:left-1/2 md:-translate-x-1/2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
                </span>

                <AnimatedContent
                  distance={80}
                  direction="horizontal"
                  reverse={!right}
                  duration={0.9}
                  className={right ? "md:col-start-2 md:pl-12" : "md:pr-12"}
                >
                  <SpotlightCard
                    className="rounded-3xl p-7"
                    spotlightColor="rgba(34, 211, 238, 0.2)"
                  >
                    <div className="relative z-10">
                      <p className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
                        {job.period}
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                        {job.role}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-white/70">
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="h-4 w-4" /> {job.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                          <MapPin className="h-3.5 w-3.5" /> {job.location}
                        </span>
                      </p>
                      <p className="mt-2 text-sm text-violet-300/90">{job.subtitle}</p>
                      <ul className="mt-5 space-y-2.5">
                        {job.points.map((p) => (
                          <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-white/75">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                            {p}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {job.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-white/70"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </AnimatedContent>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
