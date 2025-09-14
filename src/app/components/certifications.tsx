import { Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const certificationData = [
  {
    title: 'Accenture North America Data Analytics and Visualization Job Simulation',
    issuer: 'Forage',
    date: 'January 2025',
    url: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/T6kdcdKSTfg2aotxT/hzmoNKtzvAzXsEqx8_T6kdcdKSTfg2aotxT_Wj7PC4QZPdfF8Amxj_1736353814905_completion_certificate.pdf',
  },
  {
    title: 'Certification Course on Data Analytics',
    issuer: 'Tutedude Pvt Ltd.',
    date: 'N/A',
    url: 'https://upskill.tutedude.com/certificate/TD-NITI-DA-1232',
  },
  {
    title: 'Intermediate MySQL',
    issuer: 'HackerRank',
    date: 'N/A',
    url: 'https://www.hackerrank.com/certificates/759a57d4c456',
  },
  {
    title: 'Gen AI for Fraud Detection Analytics Course',
    issuer: 'Coursera',
    date: 'N/A',
    url: 'https://www.coursera.org/account/accomplishments/verify/KCU829V54ZTL',
  },
];

export default function Certifications() {
  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-headline font-bold text-primary sm:text-5xl">
          Certifications & Achievements
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          A testament to my commitment to continuous learning and growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {certificationData.map((cert) => (
          <Card key={cert.title} className="glass-card flex flex-col transition-all duration-300 hover:shadow-2xl hover:border-primary/80">
            <CardHeader>
              <div className="flex items-start space-x-4">
                 <div className="p-3 bg-gradient-to-br from-primary via-accent to-fuchsia-500 rounded-full">
                  <Award className="h-8 w-8 text-primary-foreground flex-shrink-0" />
                </div>
                <div>
                  <CardTitle className="font-headline text-xl">{cert.title}</CardTitle>
                  <p className="text-muted-foreground text-sm mt-1">
                    Issued by {cert.issuer} {cert.date !== 'N/A' && `· ${cert.date}`}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button variant="outline" asChild className="w-full mt-4">
                <a href={cert.url} target="_blank" rel="noopener noreferrer">
                  View Certificate
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
