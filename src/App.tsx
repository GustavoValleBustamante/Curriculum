import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { About } from "@/components/About/About";
import { Skills } from "@/components/Skills/Skills";
import { Experience } from "@/components/Experience/Experience";
import { Projects } from "@/components/Projects/Projects";
import { SoftSkills } from "@/components/SoftSkills/SoftSkills";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { useSmoothAnchorScroll } from "@/hooks/useSmoothAnchorScroll";

function App() {
  useSmoothAnchorScroll();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <SoftSkills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
