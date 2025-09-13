'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { verifyCertificate, VerifyCertificateOutput } from '@/ai/flows/certificate-verification';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Upload, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

const formSchema = z.object({
  certificate: z.custom<FileList>()
    .refine((files) => files && files.length > 0, 'Certificate file is required.')
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (files) => ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),
      ".jpeg, .png and .pdf files are accepted."
    ),
});

type FormValues = z.infer<typeof formSchema>;

export default function CertificateVerification() {
  const [result, setResult] = useState<VerifyCertificateOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);

    try {
      const file = data.certificate[0];
      const dataUri = await fileToDataUri(file);
      
      const verificationResult = await verifyCertificate({ certificateDataUri: dataUri });
      setResult(verificationResult);

    } catch (error) {
      console.error('Verification failed:', error);
      toast({
        variant: "destructive",
        title: "An Error Occurred",
        description: "Could not verify the certificate. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-headline font-bold text-primary sm:text-5xl">
          Certificate Verification
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Use our AI-powered tool to check the authenticity of a certificate.
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Upload Certificate</CardTitle>
            <CardDescription>
              Upload a .jpeg, .png, or .pdf file (max 5MB) to begin verification.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="certificate">Certificate File</Label>
                <Input id="certificate" type="file" {...register('certificate')} disabled={isLoading} />
                {errors.certificate && (
                   <p className="text-sm text-destructive">{errors.certificate.message as string}</p>
                )}
              </div>
              <div className="flex space-x-4">
                <Button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary/90">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="mr-2 h-4 w-4" />
                  )}
                  Verify Now
                </Button>
                <Button type="button" variant="outline" onClick={() => { reset(); setResult(null); }} disabled={isLoading} className="w-full">
                  Reset
                </Button>
              </div>
            </form>

            {result && (
              <div className="mt-8">
                <Alert variant={result.isValid ? 'default' : 'destructive'} className={result.isValid ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}>
                  {result.isValid ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  <AlertTitle className={result.isValid ? 'text-green-800' : 'text-red-800'}>
                    {result.isValid ? 'Certificate Verified' : 'Verification Failed'}
                  </AlertTitle>
                  <AlertDescription className={result.isValid ? 'text-green-700' : 'text-red-700'}>
                    {result.reason}
                  </AlertDescription>
                </Alert>
              </div>
            )}
            
            {!result && !isLoading && (
               <Alert className="mt-8 bg-blue-50 border-blue-200 text-blue-800">
                  <AlertCircle className="h-4 w-4 !text-blue-800" />
                  <AlertTitle>How it works</AlertTitle>
                  <AlertDescription>
                    Our AI analyzes the document for authenticity markers, font consistency, and verifies the issuing institution's legitimacy.
                  </AlertDescription>
                </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
