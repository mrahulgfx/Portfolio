import { preload } from "react-dom";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import GithubSection from "@/components/sections/Github";
import Contact from "@/components/sections/Contact";

export default function Home() {
  // The hero panel's contour background is the mobile LCP; let the browser fetch it before the CSS arrives.
  preload("/textures/topo-lime.svg", { as: "image", fetchPriority: "high" });
  return (
    <>
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <GithubSection />
      <About />
      <Contact />
    </>
  );
}
