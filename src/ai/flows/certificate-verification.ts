// src/ai/flows/certificate-verification.ts
'use server';

/**
 * @fileOverview Certificate verification AI agent.
 *
 * - verifyCertificate - A function that handles the certificate verification process.
 * - VerifyCertificateInput - The input type for the verifyCertificate function.
 * - VerifyCertificateOutput - The return type for the verifyCertificate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyCertificateInputSchema = z.object({
  certificateDataUri: z
    .string()
    .describe(
      "A certificate document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type VerifyCertificateInput = z.infer<typeof VerifyCertificateInputSchema>;

const VerifyCertificateOutputSchema = z.object({
  isValid: z.boolean().describe('Whether or not the certificate is valid.'),
  reason: z.string().describe('The reasoning behind the certificate validity determination.'),
});
export type VerifyCertificateOutput = z.infer<typeof VerifyCertificateOutputSchema>;

export async function verifyCertificate(input: VerifyCertificateInput): Promise<VerifyCertificateOutput> {
  return verifyCertificateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'verifyCertificatePrompt',
  input: {schema: VerifyCertificateInputSchema},
  output: {schema: VerifyCertificateOutputSchema},
  prompt: `You are an expert in document verification, specializing in certificates.

You will use this information to determine the validity of the certificate.

Consider checking for common signs of forgery or manipulation, such as inconsistent fonts,
misaligned elements, or unusual formatting. Also, consider the issuing institution and whether it is
a known and reputable organization. If the institution is unknown, use a search engine to validate that
it is a real institution and is authorized to give certificates.

If you cannot be certain about the validity of the certificate, return isValid as false.

Certificate: {{media url=certificateDataUri}}`,
});

const verifyCertificateFlow = ai.defineFlow(
  {
    name: 'verifyCertificateFlow',
    inputSchema: VerifyCertificateInputSchema,
    outputSchema: VerifyCertificateOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
