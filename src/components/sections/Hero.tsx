"use client";

import Image from "next/image";
import { ArrowDown, Mail, MapPin, Sparkles } from "lucide-react";
import Aurora from "@/components/reactbits/Aurora";
import SplitText from "@/components/reactbits/SplitText";
import RotatingText from "@/components/reactbits/RotatingText";
import ShinyText from "@/components/reactbits/ShinyText";
import StarBorder from "@/components/reactbits/StarBorder";
import Magnet from "@/components/reactbits/Magnet";
import BlurText from "@/components/reactbits/BlurText";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { photos, profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-32"
    >
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <Aurora
          colorStops={["#5b21b6", "#22d3ee", "#db2777"]}
          amplitude={1.1}
          blend={0.55}
          speed={0.6}
        />
      </div>
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />

      <div className="relative z-10 flex max-w-5xl flex-col items-center text-center">
        <div className="relative mb-6 h-28 w-28 sm:h-32 sm:w-32">
          <div className="absolute -inset-1 animate-[spin_6s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,#f472b6,#8b5cf6)] blur-[2px]" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-background">
            <Image
              src={photos.portrait}
              alt={profile.name}
              fill
              sizes="128px"
              priority
              className="scale-[2.1] object-cover object-[50%_28%]"
            />
          </div>
        </div>

        <div className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <ShinyText
            text="Open to exciting opportunities"
            speed={3}
            color="#b5b3c8"
            shineColor="#ffffff"
          />
        </div>

        <SplitText
          text={profile.name}
          tag="h1"
          className="font-[family-name:var(--font-display)] text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl md:text-8xl"
          delay={45}
          duration={0.9}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 60, rotateX: -60 }}
          to={{ opacity: 1, y: 0, rotateX: 0 }}
          trigger="load"
          hoverEffect="wave"
          textAlign="center"
        />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xl font-medium text-white/80 sm:text-3xl">
          <span>I&apos;m an</span>
          <RotatingText
            texts={profile.roles}
            mainClassName="overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-1 text-white sm:px-4"
            staggerFrom="last"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-120%" }}
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden pb-1"
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            rotationInterval={2600}
          />
        </div>

        <BlurText
          text={profile.tagline}
          delay={60}
          animateBy="words"
          direction="bottom"
          trigger="load"
          className="mt-8 max-w-2xl justify-center text-base text-muted sm:text-lg"
        />

        <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-4 w-4" /> {profile.location}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Magnet padding={60} magnetStrength={4}>
            <StarBorder
              as="a"
              href="#projects"
              color="#22d3ee"
              duration={5}
              className="font-medium"
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4" /> View my work
              </span>
            </StarBorder>
          </Magnet>
          <Magnet padding={60} magnetStrength={4}>
            <a
              href="#contact"
              className="glass inline-flex items-center gap-2 rounded-[20px] px-6 py-4 font-medium text-white transition hover:bg-white/10"
            >
              <Mail className="h-4 w-4" /> Let&apos;s talk
            </a>
          </Magnet>
        </div>

        <div className="mt-8 flex items-center gap-5 text-white/60">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition hover:scale-110 hover:text-white"
          >
            <GithubIcon className="h-6 w-6" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition hover:scale-110 hover:text-white"
          >
            <LinkedinIcon className="h-6 w-6" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="transition hover:scale-110 hover:text-white"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-28 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/50 hover:text-white"
      >
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  );
}
