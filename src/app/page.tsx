import About from "@/components/About";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import Skills from "@/components/Skills";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Intro />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Gallery />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  );
}
