import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const skills = [
  'React.js', 'Next.js', 'Node.js', 'Express.js', 'TypeScript', 
  'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Three.js', 
  'MongoDB', 'PostgreSQL', 'Git', 'Docker', 'Firebase'
];

export default function About() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-me');

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-headline font-bold text-primary sm:text-5xl">
          About Me
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          A glimpse into my background, skills, and what drives me.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
        <div className="md:col-span-1 flex justify-center">
          <Card className="w-[300px] h-[300px] rounded-full overflow-hidden shadow-2xl border-4 border-primary/20">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt="Nitin Sharma"
                width={300}
                height={300}
                className="object-cover w-full h-full"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </Card>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-2xl font-bold font-headline text-foreground mb-4">
            Who is Nitin?
          </h3>
          <p className="text-muted-foreground mb-6 text-base leading-relaxed">
            I'm a passionate and results-driven Full-Stack Developer with a knack for building beautiful, functional, and user-centric web applications. My journey in tech is fueled by a curiosity for new technologies and a desire to solve real-world problems. From crafting interactive front-end experiences with React and Three.js to designing robust back-end systems, I enjoy every aspect of the development lifecycle.
          </p>
          <h4 className="text-xl font-bold font-headline text-foreground mb-4">
            My Skillset
          </h4>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-sm px-3 py-1">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
