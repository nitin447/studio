import { Building, Calendar, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const experienceData = [
  {
    role: 'Data Analytics Intern',
    company: 'Labmentix Pvt Ltd',
    duration: 'June 2025 - July 2025',
    achievements: [
      'Derived actionable insights from large-scale datasets using Python, SQL, and Power BI, contributing to datadriven decisionmaking.',
      'Analyzed user activity data from the Strava fitness app, identifying behavior patterns and engagement trends, which supported a 15% boost in retention strategies.',
      'Conducted supply-demand analysis on Uber ride data, uncovering peak hours and high-demand locations; proposed suggestions for route optimization.',
      'Created interactive dashboards using Power BI and advanced visualizations via Matplotlib and Seaborn to communicate insights effectively.',
      'Ensured high data quality through cleaning and preprocessing of 100k+ records using Pandas and NumPy.',
    ],
  },
];

export default function Experience() {
  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-headline font-bold text-primary sm:text-5xl">
          Experience
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Hands-on experience in the tech industry, learning and growing.
        </p>
      </div>

      <div className="relative">
        {/* The timeline line */}
        <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border hidden md:block" aria-hidden="true" />

        {experienceData.map((exp, index) => (
          <div
            key={exp.company}
            className="relative mb-12 md:mb-20"
          >
            {/* The timeline dot */}
            <div className="md:absolute top-5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-card hidden md:block"></div>
            <Card
              className={`glass-card md:w-[calc(50%-2.5rem)] transition-all duration-300 hover:shadow-2xl hover:border-primary/80 mx-auto ${
                index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
              }`}
            >
              <CardHeader>
                <CardTitle className="font-headline text-xl">{exp.role}</CardTitle>
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 text-sm text-muted-foreground pt-1">
                  <div className="flex items-center">
                    <Building className="mr-2 h-4 w-4" />
                    <span>{exp.company}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4" />
                    <span>{exp.duration}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="h-4 w-4 mr-3 mt-1 text-accent flex-shrink-0" />
                      <span className="text-muted-foreground">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
