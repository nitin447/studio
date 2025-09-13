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
        
        <section id="about" className="py-16 sm:py-24 glass-card m-4 sm:m-8 rounded-2xl">
          <About />
        </section>

        <section id="projects" className="py-16 sm:py-24 glass-card m-4 sm:m-8 rounded-2xl">
          <Projects />
        </section>

        <section id="experience" className="py-16 sm:py-24 glass-card m-4 sm:m-8 rounded-2xl">
          <Experience />
        </section>
        
        <section id="certificates" className="py-16 sm:py-24 glass-card m-4 sm:m-8 rounded-2xl">
          <Certifications />
        </section>
        
        <section id="contact" className="py-16 sm:py-24 glass-card m-4 sm:m-8 rounded-2xl">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}
