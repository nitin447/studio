import { Building, Calendar, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const internshipData = [
  {
    role: 'Full-Stack Developer Intern',
    company: 'Tech Solutions Inc.',
    duration: 'June 2023 - Aug 2023',
    achievements: [
      'Developed and maintained features for a client-facing web application using React and Node.js.',
      'Collaborated with a team of developers to implement a new REST API for mobile clients.',
      'Participated in agile development cycles, including sprint planning and daily stand-ups.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Creative Agency Co.',
    duration: 'Jan 2023 - Mar 2023',
    achievements: [
      'Built responsive landing pages for marketing campaigns using HTML, CSS, and JavaScript.',
      'Assisted in the redesign of the company\'s main website, improving user experience scores by 15%.',
      'Gained experience with version control systems like Git in a collaborative environment.',
    ],
  },
];

export default function Internships() {
  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-headline font-bold text-primary sm:text-5xl">
          Internship Experience
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Hands-on experience in the tech industry, learning and growing.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border hidden md:block" />

        {internshipData.map((internship, index) => (
          <div
            key={internship.company}
            className="relative mb-12 md:mb-20"
          >
            <div className="md:absolute top-5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-card hidden md:block"></div>
            <Card
              className={`md:w-[calc(50%-2.5rem)] transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
                index % 2 === 0
                  ? 'md:ml-auto md:mr-[2.5rem]'
                  : 'md:ml-[2.5rem]'
              }`}
            >
              <CardHeader>
                <CardTitle className="font-headline text-xl">{internship.role}</CardTitle>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground pt-1">
                  <div className="flex items-center">
                    <Building className="mr-2 h-4 w-4" />
                    <span>{internship.company}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4" />
                    <span>{internship.duration}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {internship.achievements.map((achievement, i) => (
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
