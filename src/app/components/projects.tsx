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
    title: 'Bike Dekho Analysis using Python EDA',
    description: 'This project performs an in-depth Exploratory Data Analysis (EDA) on the "Bike Dekho" dataset. By leveraging Python libraries like Pandas, NumPy, Matplotlib, and Seaborn, it uncovers valuable insights into customer behavior, popular bike models, and pricing trends. The analysis helps in understanding market dynamics and identifying key factors that influence bike sales and pricing.',
    tags: ['Python', 'EDA', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com/nitin447/Bike-Dekho-Analysis-Using-Python.git',
    liveUrl: 'https://bike-dekho-analysis-using-python-d3duq3kxafyamobemt6yuy.streamlit.app/',
  },
  {
    id: 'project-2',
    title: "Uber's Dynamic Fare Optimization Engine",
    description: "This project introduces an intelligent, multi-faceted system for Uber's fare pricing. It leverages a Neural Network to accurately predict fare prices based on historical data. A Reinforcement Learning model then optimizes these prices in real-time to maximize revenue while balancing supply and demand. Crucially, SHAP (SHapley Additive exPlanations) is integrated to provide transparency and explain the AI's pricing decisions, making the model interpretable.",
    tags: ['Neural Networks', 'Reinforcement Learning', 'SHAP', 'Streamlit'],
    githubUrl: 'https://github.com/nitin447/Uber_Dynamic_Fare_Optimization_Engine.git',
    liveUrl: 'https://uberdynamicfareoptimizationengine-mdskrzc6pnaqtqgry4pqh5.streamlit.app/',
  },
  {
    id: 'project-3',
    title: 'Breast Cancer Predictor using Neural Networks',
    description: 'This project implements a sophisticated machine learning model to predict the nature of breast cancer tumors. By leveraging a Neural Network built with Python and scikit-learn, it analyzes key diagnostic features to classify tumors as either malignant or benign, aiding in early and accurate diagnosis.',
    tags: ['Python', 'Streamlit', 'scikit-learn', 'Explainable AI', 'Neural Networks', 'Pandas'],
    githubUrl: 'https://github.com/nitin447/Breast-Cancer-Prediction-Using-Neural-Networks-.git',
    liveUrl: 'https://nlyldpisrjvcxmvkhv837n.streamlit.app/',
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {projectsData.map((project, index) => {
          const projectImage = PlaceHolderImages.find((p) => p.id === project.id);
          const isBikeProject = project.id === 'project-1';
          return (
            <Card key={project.id} className="glass-card flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-primary/80">
              <CardHeader className="p-0">
                {projectImage && (
                  <div className="aspect-[2/1] bg-muted/30">
                    <Image
                      src={projectImage.imageUrl}
                      alt={project.title}
                      width={600}
                      height={400}
                      className={`w-full h-full ${isBikeProject ? 'object-scale-down p-4' : 'object-cover'}`}
                      data-ai-hint={projectImage.imageHint}
                    />
                  </div>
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
