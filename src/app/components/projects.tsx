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
import { Github, ExternalLink, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import Typewriter from './typewriter';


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
   {
    id: 'project-4',
    title: 'Netflix Movies and TV Shows Data Analysis using SQL',
    description: "This project conducts a deep-dive analysis of the Netflix dataset, leveraging advanced SQL techniques to uncover actionable insights. By performing complex queries, including joins, subqueries, and window functions, the analysis explores content distribution by country, identifies popular genres, and tracks trends in movie and TV show releases over time. The goal is to answer critical business questions that could inform content acquisition strategy, guide marketing efforts, and enhance user recommendations on the platform.",
    tags: ['SQL', 'Data Analysis', 'Netflix'],
    githubUrl: 'https://github.com/nitin447/Netflix-Data-Analysis-Using-SQL.git',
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
        {projectsData.map((project) => {
          const projectImage = PlaceHolderImages.find((p) => p.id === project.id);
          return (
            <Card key={project.id} className="glass-card flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-primary/80 h-[700px]">
              <div className="flex-shrink-0">
                {projectImage && (
                  <div className="relative h-64 bg-muted/30">
                    <Image
                      src={projectImage.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover"
                      data-ai-hint={projectImage.imageHint}
                    />
                  </div>
                )}
              </div>
              <div className="flex flex-col flex-grow p-6">
                <CardHeader className="p-0">
                    <CardTitle className="font-headline text-2xl h-16">{project.title}</CardTitle>
                    <Collapsible className="mt-2" defaultOpen={true}>
                      <CollapsibleContent>
                        <CardDescription>
                           <Typewriter text={project.description} speed={10} />
                        </CardDescription>
                      </CollapsibleContent>
                      <CollapsibleTrigger asChild>
                        <Button variant="link" className="p-0 h-auto text-primary group">
                          Read Less
                          <ChevronDown className="h-4 w-4 ml-1 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                        </Button>
                      </CollapsibleTrigger>
                    </Collapsible>
                </CardHeader>
                <CardContent className="flex-grow p-0 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="p-0 pt-6 mt-auto">
                  <div className="flex justify-start gap-2 w-full">
                    <Button variant="outline" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                    {project.liveUrl && (
                      <Button className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardFooter>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
