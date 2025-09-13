import Link from 'next/link';
import { Github, Linkedin, Code, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="bg-card/70 backdrop-blur-lg border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <Link href="/" className="inline-flex items-center space-x-2 mb-4">
              <Code className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline text-lg">
                Nitin Sharma
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Crafting digital experiences, one line of code at a time.
            </p>
          </div>
          
          <div>
            <h3 className="font-headline font-semibold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-muted-foreground hover:text-primary">About</a></li>
              <li><a href="#projects" className="text-muted-foreground hover:text-primary">Projects</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-semibold mb-4 text-primary">Connect</h3>
            <div className="flex justify-center md:justify-start space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://github.com/nitin447" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5 text-muted-foreground hover:text-primary" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.linkedin.com/in/nitin-sharma-2b950a297" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.instagram.com/nitin_sharma8293?utm_source=qr&igsh=MTF4cmlwdDQyZGpxZA==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary" />
                </a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">nitinsharma814585@gmail.com</p>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Nitin Sharma. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
