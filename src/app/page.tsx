import ClickSpark from "@/components/reactbits/ClickSpark";
import DockNav from "@/components/DockNav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import BeyondCode from "@/components/sections/BeyondCode";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <ClickSpark sparkColor={["#a78bfa", "#22d3ee", "#f472b6"]} sparkCount={10} sparkRadius={22}>
      <main className="relative">
        <Hero />
        <About />
        <BeyondCode />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <DockNav />
    </ClickSpark>
  );
}
