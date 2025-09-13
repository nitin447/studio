'use client';

import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

const ThreeScene = dynamic(() => import('@/app/components/three-scene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-background" />,
});

const Hero = () => {
  const handleScrollDown = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section id="hero" className="relative h-[calc(100vh-3.5rem)] w-full overflow-hidden">
      <ThreeScene />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-gradient-to-t from-background via-background/50 to-transparent">
        <div className="relative z-10 px-4">
          <h1 className="text-5xl font-black tracking-tight font-headline sm:text-6xl md:text-7xl lg:text-8xl bg-clip-text text-transparent bg-gradient-to-br from-primary-foreground via-accent to-primary-foreground">
            Nitin Sharma
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground sm:text-xl md:text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-accent via-primary to-accent">
            Data Analyst | ML Engineer
          </p>
           <p className="mt-2 max-w-2xl mx-auto text-md text-muted-foreground sm:text-lg bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary-foreground">
            B.Tech Student at NIT Durgapur
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get in Touch
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-foreground border-foreground hover:bg-foreground hover:text-background"
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <Button variant="ghost" size="icon" className="text-foreground animate-bounce" onClick={handleScrollDown}>
            <ArrowDown className="h-6 w-6" />
          </Button>
      </div>
    </section>
  );
};

export default Hero;
