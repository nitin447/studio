import About from "@/app/components/about";
import Certifications from "@/app/components/certifications";
import Contact from "@/app/components/contact";
import Footer from "@/app/components/footer";
import Header from "@/app/components/header";
import Hero from "@/app/components/hero";
import Experience from "@/app/components/experience";
import Projects from "@/app/components/projects";
import AnimateOnScroll from "./components/animate-on-scroll";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <Hero />
        
        <div className="container mx-auto px-4 space-y-24 sm:space-y-32 my-24 sm:my-32">
          <AnimateOnScroll>
            <section id="about" className="glass-card p-8 rounded-xl">
              <About />
            </section>
          </AnimateOnScroll>

          <AnimateOnScroll>
            <section id="projects" className="glass-card p-8 rounded-xl">
              <Projects />
            </section>
          </AnimateOnScroll>

          <AnimateOnScroll>
            <section id="experience" className="glass-card p-8 rounded-xl">
              <Experience />
            </section>
          </AnimateOnScroll>
          
          <AnimateOnScroll>
            <section id="certificates" className="glass-card p-8 rounded-xl">
              <Certifications />
            </section>
          </AnimateOnScroll>
          
          <AnimateOnScroll>
            <section id="contact" className="glass-card p-8 rounded-xl">
              <Contact />
            </section>
          </AnimateOnScroll>
        </div>
      </main>
      <Footer />
    </div>
  );
}
