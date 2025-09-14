import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Typewriter from './typewriter';

const technicalSkills = [
  'Python', 'SQL', 'Java', 'C', 'Pandas', 'Numpy', 'Matplotlib', 
  'Pytorch', 'Tensorflow', 'scikit-learn', 'Streamlit', 'Power BI', 
  'Excel', 'PowerPoint', 'MySQL', 'PostgreSQL', 'PyCharm', 
  'Jupyter Notebook', 'Visual Studio Code'
];

const nonTechnicalSkills = ['Communication', 'Business Exposure', 'Time Management'];

export default function About() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-me');
  const objectiveText = "As a driven and analytical data science enthusiast, I aim to leverage my expertise in data analysis, statistical modeling, and machine learning to architect innovative, data-centric solutions. My goal is to transform complex datasets into actionable intelligence that not only drives strategic business decisions but also fuels significant growth and efficiency. I am passionate about continuous learning and contributing to challenging projects where I can make a tangible impact.";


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
          <Card className="w-[300px] h-[300px] rounded-full overflow-hidden shadow-2xl border-4 border-primary/20 glass-card">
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
            Objective
          </h3>
          <p className="text-muted-foreground mb-6 text-base leading-relaxed">
            <Typewriter text={objectiveText} speed={10} />
          </p>
          <h4 className="text-xl font-bold font-headline text-foreground mb-4">
            Technical Skills
          </h4>
          <div className="flex flex-wrap gap-2">
            {technicalSkills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-sm px-3 py-1">
                {skill}
              </Badge>
            ))}
          </div>
          <h4 className="text-xl font-bold font-headline text-foreground mt-6 mb-4">
            Non-Technical Skills
          </h4>
          <div className="flex flex-wrap gap-2">
            {nonTechnicalSkills.map((skill) => (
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
