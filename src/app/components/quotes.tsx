
'use client';

import * as React from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { Quote } from 'lucide-react';

const quotes = [
  {
    quote: "Without data, you're just another person with an opinion.",
    author: 'W. Edwards Deming',
  },
  {
    quote:
      'The goal is to turn data into information, and information into insight.',
    author: 'Carly Fiorina',
  },
  {
    quote:
      'Machine learning is the last invention that humanity will ever need to make.',
    author: 'Nick Bostrom',
  },
   {
    quote: 'Data is the new oil.',
    author: 'Clive Humby',
  },
  {
    quote: 'The world is one big data problem.',
    author: 'Andrew McAfee',
  }
];

export default function Quotes() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <div className="w-full">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-headline font-bold text-primary sm:text-5xl">
            Words of Wisdom
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A few quotes that inspire my work in Data, Analytics and Machine Learning.
            </p>
      </div>
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {quotes.map((item, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className="glass-card border-0">
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center min-h-[250px]">
                    <Quote className="w-12 h-12 text-primary mb-4 transition-transform duration-500 ease-in-out transform group-hover:scale-110" />
                    <p className="text-xl md:text-2xl font-medium text-foreground mb-4">
                      "{item.quote}"
                    </p>
                    <footer className="text-md text-muted-foreground">
                      - {item.author}
                    </footer>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
