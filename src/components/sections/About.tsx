"use client";

import Image from "next/image";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import TiltedCard from "@/components/reactbits/TiltedCard";
import CountUp from "@/components/reactbits/CountUp";
import GradientText from "@/components/reactbits/GradientText";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SectionHeading from "@/components/SectionHeading";
import { photos, profile, stats } from "@/data/portfolio";

function ProfileFace() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0a12] p-7">
      <Image
        src={photos.portrait}
        alt={`${profile.name} portrait`}
        fill
        sizes="320px"
        priority
        className="object-cover object-[50%_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/25 via-transparent to-cyan-500/20 mix-blend-overlay" />
      <div className="relative flex items-center justify-between font-mono text-xs text-white/80">
        <span className="rounded-full bg-black/40 px-2.5 py-1 backdrop-blur">AJ://portfolio</span>
        <span className="rounded-full bg-black/40 px-2.5 py-1 backdrop-blur">v2026</span>
      </div>
      <div className="relative">
        <GradientText
          colors={["#a78bfa", "#22d3ee", "#f472b6", "#a78bfa"]}
          animationSpeed={6}
          className="font-[family-name:var(--font-display)] text-2xl font-bold"
        >
          {profile.name}
        </GradientText>
        <p className="text-sm text-white/75">AI Full-Stack Developer</p>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-4 py-28 sm:px-6">
      <SectionHeading label="About me" title="Engineer. Builder. Problem-solver." />

      <div className="grid items-center gap-14 lg:grid-cols-[1fr_360px]">
        <div>
          <ScrollReveal
            baseOpacity={0.12}
            enableBlur
            baseRotation={2}
            blurStrength={6}
            textClassName="!text-xl sm:!text-2xl !leading-relaxed !font-medium text-white/90"
          >
            {profile.summary}
          </ScrollReveal>
        </div>

        <AnimatedContent distance={80} direction="horizontal" duration={1} className="mx-auto">
          <TiltedCard
            containerHeight={420}
            containerWidth={320}
            imageHeight={420}
            imageWidth={320}
            rotateAmplitude={12}
            scaleOnHover={1.04}
            glare={0.25}
            radius={28}
            floating
          >
            <ProfileFace />
          </TiltedCard>
        </AnimatedContent>
      </div>

      <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <AnimatedContent key={s.label} distance={50} delay={i * 0.1} duration={0.8}>
            <div className="glass rounded-2xl p-6 text-center">
              <div className="font-[family-name:var(--font-display)] text-4xl font-bold text-white sm:text-5xl">
                <CountUp to={s.value} duration={2} />
                <span className="text-cyan-400">{s.suffix}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
