"use client";

import SplitText from "@/components/reactbits/SplitText";
import DecryptedText from "@/components/reactbits/DecryptedText";

export default function SectionHeading({
  label,
  title,
  className = "",
}: {
  label: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={`mb-14 flex flex-col gap-3 ${className}`}>
      <span className="section-label">
        <DecryptedText text={`// ${label}`} animateOn="view" sequential speed={40} />
      </span>
      <SplitText
        text={title}
        tag="h2"
        className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-6xl"
        splitType="words"
        delay={80}
        duration={0.8}
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        textAlign="left"
      />
    </div>
  );
}
