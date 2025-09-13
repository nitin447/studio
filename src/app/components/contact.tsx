'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, User, MessageSquare, Instagram } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);


export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast({
        variant: 'destructive',
        title: 'Missing Fields',
        description: 'Please fill out all fields before submitting.',
      });
      return;
    }

    const subject = encodeURIComponent(`Contact from Portfolio: ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:nitinsharma814585@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-headline font-bold text-primary sm:text-5xl">
          Get In Touch
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Have a project in mind or just want to say hello? I'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <Card className="p-6 flex items-center glass-card transition-all duration-300 hover:shadow-2xl hover:border-primary/80">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-orange-400 rounded-full mr-4">
              <Mail className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Email</h3>
              <a href="mailto:nitinsharma814585@gmail.com" className="text-muted-foreground hover:text-primary transition">
                nitinsharma814585@gmail.com
              </a>
            </div>
          </Card>
          <Card className="p-6 flex items-center glass-card transition-all duration-300 hover:shadow-2xl hover:border-primary/80">
            <div className="p-3 bg-gradient-to-br from-teal-500 to-cyan-400 rounded-full mr-4">
              <Phone className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Phone</h3>
              <a href="https://wa.me/918293058610" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">
                <div className="flex items-center space-x-2">
                  <p>+91 8293058610</p>
                  <WhatsAppIcon className="h-5 w-5 text-green-500" />
                </div>
              </a>
            </div>
          </Card>
          <Card className="p-6 flex items-center glass-card transition-all duration-300 hover:shadow-2xl hover:border-primary/80">
            <div className="p-3 bg-gradient-to-br from-pink-500 to-yellow-500 rounded-full mr-4">
              <Instagram className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Instagram</h3>
              <a href="https://www.instagram.com/nitin_sharma8293?utm_source=qr&igsh=MTF4cmlwdDQyZGpxZA==" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition">
                @nitin_sharma8293
              </a>
            </div>
          </Card>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Send a Message</CardTitle>
            <CardDescription>I'll get back to you as soon as possible.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
              <div className="relative">
                 <MessageSquare className="absolute left-3 top-5 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Textarea
                  placeholder="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-[120px] pl-10"
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
