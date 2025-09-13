import About from "@/app/components/about";
import Certifications from "@/app/components/certifications";
import Contact from "@/app/components/contact";
import Footer from "@/app/components/footer";
import Header from "@/app/components/header";
import Hero from "@/app/components/hero";
import Experience from "@/app/components/experience";
import Projects from "@/app/components/projects";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        
        <section id="about" className="py-16 sm:py-24">
          <About />
        </section>

        <section id="projects" className="py-16 sm:py-24">
          <Projects />
        </section>

        <section id="experience" className="py-16 sm:py-24">
          <Experience />
        </section>
        
        <section id="certificates" className="py-16 sm:py-24">
          <Certifications />
        </section>
        
        <section id="contact" className="py-16 sm:py-24">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}
