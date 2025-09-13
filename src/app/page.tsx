import About from "@/app/components/about";
import Certifications from "@/app/components/certifications";
import Contact from "@/app/components/contact";
import Footer from "@/app/components/footer";
import Header from "@/app/components/header";
import Hero from "@/app/components/hero";
import Experience from "@/app/components/experience";
import Projects from "@/app/components/projects";
import AnimateOnScroll from "@/app/components/animate-on-scroll";
import Quotes from "@/app/components/quotes";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        
        <div className="container mx-auto px-4 space-y-24 sm:space-y-32 py-24 sm:py-32">
          <AnimateOnScroll
            animationClassName="animate-fade-in-up"
            hiddenClassName="opacity-0 translate-y-10"
          >
            <section id="about" className="glass-card p-8 rounded-xl">
              <About />
            </section>
          </AnimateOnScroll>
          
          <AnimateOnScroll
            animationClassName="animate-fade-in-up"
            hiddenClassName="opacity-0 translate-y-10"
          >
            <section id="quotes" className="glass-card p-8 rounded-xl">
              <Quotes />
            </section>
          </AnimateOnScroll>

          <AnimateOnScroll
            animationClassName="animate-fade-in-up"
            hiddenClassName="opacity-0 translate-y-10"
          >
            <section id="projects" className="glass-card p-8 rounded-xl">
              <Projects />
            </section>
          </AnimateOnScroll>

          <AnimateOnScroll
            animationClassName="animate-fade-in-up"
            hiddenClassName="opacity-0 translate-y-10"
          >
            <section id="experience" className="glass-card p-8 rounded-xl">
              <Experience />
            </section>
          </AnimateOnScroll>
          
          <AnimateOnScroll
            animationClassName="animate-fade-in-up"
            hiddenClassName="opacity-0 translate-y-10"
          >
            <section id="certificates" className="glass-card p-8 rounded-xl">
              <Certifications />
            </section>
          </AnimateOnScroll>
          
          <AnimateOnScroll
            animationClassName="animate-fade-in-up"
            hiddenClassName="opacity-0 translate-y-10"
          >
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
