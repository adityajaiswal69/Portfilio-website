"use client";

import { useEffect, useState } from "react";
import { Briefcase, FolderGit2, GraduationCap, Home, Layers, Mail, User } from "lucide-react";
import Dock from "@/components/reactbits/Dock";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/data/portfolio";

const sections = [
  { id: "home", label: "Home", Icon: Home },
  { id: "about", label: "About", Icon: User },
  { id: "skills", label: "Skills", Icon: Layers },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "education", label: "Education", Icon: GraduationCap },
  { id: "contact", label: "Contact", Icon: Mail },
];

export default function DockNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const items = [
    ...sections.map(({ id, label, Icon }) => ({
      icon: <Icon className="h-5 w-5 text-white" />,
      label,
      active: active === id,
      onClick: () => go(id),
    })),
    { separator: true },
    {
      icon: <GithubIcon className="h-5 w-5 text-white" />,
      label: "GitHub",
      onClick: () => window.open(profile.github, "_blank", "noopener"),
    },
    {
      icon: <LinkedinIcon className="h-5 w-5 text-white" />,
      label: "LinkedIn",
      onClick: () => window.open(profile.linkedin, "_blank", "noopener"),
    },
  ];

  return (
    <nav
      aria-label="Section navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-[110px] [&>*]:pointer-events-auto"
    >
      <Dock
        items={items}
        baseItemSize={44}
        magnification={64}
        panelHeight={60}
        accentColor="#8b5cf6"
        tiles={false}
      />
    </nav>
  );
}
