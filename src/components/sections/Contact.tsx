"use client";

import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import GradientText from "@/components/reactbits/GradientText";
import DecryptedText from "@/components/reactbits/DecryptedText";
import StarBorder from "@/components/reactbits/StarBorder";
import Magnet from "@/components/reactbits/Magnet";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import TiltedCard from "@/components/reactbits/TiltedCard";
import { photos, profile } from "@/data/portfolio";

export default function Contact() {
  const links = [
    { href: `mailto:${profile.email}`, label: profile.email, Icon: Mail },
    { href: `tel:${profile.phone.replace(/\s/g, "")}`, label: profile.phone, Icon: Phone },
    { href: profile.linkedin, label: "linkedin.com/in/aditya-jaiswal-web", Icon: LinkedinIcon },
    { href: profile.github, label: "github.com/adityajaiswal69", Icon: GithubIcon },
  ];

  return (
    <section id="contact" className="relative overflow-hidden px-4 pt-28 pb-40 sm:px-6">
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
        <span className="section-label">
          <DecryptedText text="// What's next?" animateOn="view" sequential speed={40} />
        </span>

        <AnimatedContent distance={50} duration={1} className="mt-5">
          <h2 className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight sm:text-7xl">
            <GradientText
              colors={["#a78bfa", "#22d3ee", "#f472b6", "#a78bfa"]}
              animationSpeed={5}
            >
              Let&apos;s build something great.
            </GradientText>
          </h2>
        </AnimatedContent>

        <p className="mt-6 max-w-xl text-lg text-muted">
          Have a SaaS idea, an AI feature, or a product that needs shipping? My inbox is always
          open — I&apos;ll get back to you quickly.
        </p>

        <div className="mt-10">
          <Magnet padding={80} magnetStrength={3}>
            <StarBorder
              as="a"
              href={`mailto:${profile.email}`}
              color="#a78bfa"
              duration={4}
              className="text-lg font-semibold"
            >
              <span className="inline-flex items-center gap-2 px-2">
                <Mail className="h-5 w-5" /> Say hello
              </span>
            </StarBorder>
          </Magnet>
        </div>

        <div className="mt-14 grid w-full gap-3 sm:grid-cols-2">
          {links.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="glass group flex items-center gap-3 rounded-2xl px-5 py-4 text-left text-white/80 transition hover:border-violet-400/50 hover:text-white"
            >
              <Icon className="h-5 w-5 shrink-0 text-cyan-300 transition group-hover:scale-110" />
              <span className="truncate">{label}</span>
            </a>
          ))}
        </div>

        <p className="mt-10 inline-flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-4 w-4" /> Based in {profile.location}
        </p>
      </div>

      <AnimatedContent distance={80} direction="horizontal" duration={1} className="mx-auto">
        <TiltedCard
          containerHeight={460}
          containerWidth={340}
          imageHeight={460}
          imageWidth={340}
          rotateAmplitude={10}
          scaleOnHover={1.03}
          glare={0.2}
          radius={28}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-white/10">
            <Image
              src={photos.side}
              alt={`${profile.name} smiling`}
              fill
              sizes="340px"
              className="object-cover object-[45%_40%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 flex items-center gap-2 rounded-2xl bg-black/45 px-4 py-3 text-sm text-white backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Usually replies within a day
            </div>
          </div>
        </TiltedCard>
      </AnimatedContent>
      </div>

      <footer className="relative mx-auto mt-24 max-w-6xl border-t border-white/10 pt-8 text-center text-sm text-white/40">
        © 2026 {profile.name}. Designed & built with Next.js and React Bits.
      </footer>
    </section>
  );
}
