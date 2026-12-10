"use client";

import { ArrowUpRight, Clock, Globe } from "lucide-react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import ShinyText from "@/components/reactbits/ShinyText";
import SectionHeading from "@/components/SectionHeading";
import { GithubIcon } from "@/components/icons";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-4 py-28 sm:px-6">
      <SectionHeading label="Selected work" title="Projects I've built" />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <AnimatedContent
            key={p.title}
            distance={70}
            delay={(i % 2) * 0.12}
            duration={0.9}
            scale={0.96}
          >
            <SpotlightCard
              className="group flex h-full flex-col rounded-3xl p-7 sm:p-8"
              spotlightColor={p.accent}
            >
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-sm text-white/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight className="h-6 w-6 text-white/30 transition duration-300 group-hover:rotate-45 group-hover:text-white" />
                </div>

                <p className="mt-6 text-sm font-medium text-cyan-300">
                  <ShinyText text={p.kicker} color="#67e8f9" shineColor="#ffffff" speed={4} />
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-white">
                  {p.title}
                </h3>
                <p className="mt-4 leading-relaxed text-white/70">{p.description}</p>

                <ul className="mt-5 space-y-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm text-white/65">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-white/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                  {p.live ? (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-cyan-200"
                    >
                      <Globe className="h-4 w-4" /> Live demo
                    </a>
                  ) : null}
                  {p.github ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      <GithubIcon className="h-4 w-4" /> Source
                    </a>
                  ) : null}
                  {!p.live && !p.github ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 px-4 py-2 text-sm text-white/45">
                      <Clock className="h-4 w-4" /> Link coming soon
                    </span>
                  ) : null}
                </div>
              </div>
            </SpotlightCard>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
