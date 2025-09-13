import About from "@/app/components/about";
import Certifications from "@/app/components/certifications";
import Contact from "@/app/components/contact";
import Footer from "@/app/components/footer";
import Header from "@/app/components/header";
import Hero from "@/app/components/hero";
import Experience from "@/app/components/experience";
import Projects from "@/app/components/projects";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        
        <div className="space-y-24 sm:space-y-32">
          <section id="about" className="pt-24 sm:pt-32">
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
          
          <section id="contact" className="pb-24 sm:pb-32">
            <Contact />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
