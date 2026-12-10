import ClickSpark from "@/components/reactbits/ClickSpark";
import FadeContent from "@/components/reactbits/FadeContent";
import SwarmCursor from "@/components/reactbits/SwarmCursor";
import DockNav from "@/components/DockNav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import BeyondCode from "@/components/sections/BeyondCode";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

// Every section fades in (with blur) as it scrolls into view.
// BeyondCode is left unwrapped: its sticky scroll-expand runs its own animation.
const Fade = ({ children }: { children: React.ReactNode }) => (
  <FadeContent effect="fade" blur duration={1.1} ease="power2.out" threshold={0.12} initialOpacity={0}>
    {children}
  </FadeContent>
);

export default function Home() {
  return (
    <ClickSpark sparkColor={["#a78bfa", "#22d3ee", "#f472b6"]} sparkCount={10} sparkRadius={22}>
      <main className="relative">
        <FadeContent trigger="mount" effect="focus" blur duration={1.4} initialOpacity={0}>
          <Hero />
        </FadeContent>
        <Fade>
          <About />
        </Fade>
        <BeyondCode />
        <Fade>
          <Skills />
        </Fade>
        <Fade>
          <Experience />
        </Fade>
        <Fade>
          <Projects />
        </Fade>
        <Fade>
          <Education />
        </Fade>
        <Fade>
          <Contact />
        </Fade>
      </main>

      {/* Full-screen particle swarm that follows the cursor; clicks pass through it. */}
      <SwarmCursor
        className="!fixed inset-0 z-[60] !h-screen !w-screen pointer-events-none"
        count={600}
        size={2.4}
        color="#a78bfa"
        accentColor="#22d3ee"
        spread={80}
        clickEffect="pulse"
      />
      <DockNav />
    </ClickSpark>
  );
}
