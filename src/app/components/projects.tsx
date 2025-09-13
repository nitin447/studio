import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Github, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const projectsData = [
  {
    id: 'project-1',
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce website with product listings, user authentication, and a shopping cart, built with the MERN stack.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    githubUrl: 'https://github.com/nitin447',
    liveUrl: '#',
  },
  {
    id: 'project-2',
    title: 'Interactive Data Dashboard',
    description: 'A dynamic dashboard for visualizing complex datasets, featuring interactive charts and filters using D3.js and React.',
    tags: ['React', 'D3.js', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/nitin447',
    liveUrl: '#',
  },
  {
    id: 'project-3',
    title: '3D Portfolio Website',
    description: 'A personal portfolio showcasing projects and skills through an interactive 3D experience built with Three.js and Next.js.',
    tags: ['Next.js', 'Three.js', 'GenAI', 'Shadcn/ui'],
    githubUrl: 'https://github.com/nitin447',
    liveUrl: '#',
  },
];

export default function Projects() {
  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-headline font-bold text-primary sm:text-5xl">
          My Projects
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          A selection of my work. See something you like? Let's talk.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project) => {
          const projectImage = PlaceHolderImages.find((p) => p.id === project.id);
          return (
            <Card key={project.id} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <CardHeader className="p-0">
                {projectImage && (
                  <Image
                    src={projectImage.imageUrl}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint={projectImage.imageHint}
                  />
                )}
                <div className="p-6">
                  <CardTitle className="font-headline text-2xl">{project.title}</CardTitle>
                   <CardDescription className="mt-2">{project.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow p-6 pt-0">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <div className="flex justify-start gap-2 w-full">
                  <Button variant="outline" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                       <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
