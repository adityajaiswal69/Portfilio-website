"use client";

import ScrollExpand from "@/components/reactbits/ScrollExpand";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { photos, profile } from "@/data/portfolio";

// Full-bleed photo that grows from a rounded card to the whole screen as you scroll,
// followed by a scroll-revealed personal note.
export default function BeyondCode() {
  return (
    <section id="beyond" className="relative">
      <ScrollExpand
        src={photos.mountains}
        alt={`${profile.name} in the mountains`}
        title="Beyond the code"
        scrollHint="Keep scrolling ↓"
        useWindowScroll
        startWidth={40}
        startHeight={62}
        startRadius={28}
        mediaZoom={1.3}
        scrollDistance={1.1}
        holdDistance={0.4}
        overlayScrim={0.55}
      >
        <div className="mt-auto flex flex-col items-center pb-24">
          <p className="section-label mb-3">{"// Off the keyboard"}</p>
          <h3 className="max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.6)] sm:text-5xl">
            Chasing views, quiet mornings and fresh ideas.
          </h3>
          <p className="mt-4 max-w-xl text-sm text-white/85 sm:text-lg">
            From the hills of North Bengal to the terminal — I recharge outdoors and come back
            with better products.
          </p>
        </div>
      </ScrollExpand>

      <div className="mx-auto max-w-5xl px-4 py-28 sm:px-6">
        <ScrollReveal
          baseOpacity={0.1}
          enableBlur
          baseRotation={3}
          blurStrength={8}
          textClassName="!font-[family-name:var(--font-display)] !text-3xl sm:!text-5xl !leading-tight !font-semibold text-white"
        >
          I believe great software feels effortless. Behind every smooth screen is careful
          engineering — clean APIs, solid data, thoughtful AI, and the patience to sweat the
          details until it just works.
        </ScrollReveal>
      </div>
    </section>
  );
}
