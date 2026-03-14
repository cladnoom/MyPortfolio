import About from "@/components/about";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Projects from "@/components/projects";
import Research from "@/components/research";
import Skills from "@/components/skills";

export default function HomePage() {
  return (
    <main className="relative overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.18),transparent_24%),radial-gradient(circle_at_80%_18%,rgba(113,74,29,0.12),transparent_18%),linear-gradient(180deg,#0b0a0f_0%,#110e16_44%,#09080c_100%)]" />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Research />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
