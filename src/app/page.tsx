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
      <main>
        <Hero />
        
        <div className="container mx-auto px-4 my-24 sm:my-32 space-y-24 sm:space-y-32">
          <section id="about" className="glass-card p-8 rounded-xl">
            <About />
          </section>

          <section id="projects" className="glass-card p-8 rounded-xl">
            <Projects />
          </section>

          <section id="experience" className="glass-card p-8 rounded-xl">
            <Experience />
          </section>
          
          <section id="certificates" className="glass-card p-8 rounded-xl">
            <Certifications />
          </section>
          
          <section id="contact" className="glass-card p-8 rounded-xl">
            <Contact />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
