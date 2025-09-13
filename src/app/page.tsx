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
        
        <div className="space-y-16 sm:space-y-24 my-16 sm:my-24">
          <section id="about">
            <About />
          </section>

          <section id="projects">
            <Projects />
          </section>

          <section id="experience">
            <Experience />
          </section>
          
          <section id="certificates">
            <Certifications />
          </section>
          
          <section id="contact">
            <Contact />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
