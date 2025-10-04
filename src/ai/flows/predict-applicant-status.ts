'use server';

/**
 * @fileOverview A flow to predict the approval status of an applicant based on their data.
 *
 * - predictApplicantStatus - A function that handles the applicant status prediction process.
 * - PredictApplicantStatusInput - The input type for the predictApplicantStatus function.
 * - PredictApplicantStatusOutput - The return type for the predictApplicantStatus function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictApplicantStatusInputSchema = z.object({
  fullName: z.string().describe('The full name of the applicant.'),
  email: z.string().email().describe('The email address of the applicant.'),
  phone: z.string().describe('The phone number of the applicant.'),
  jobTitle: z.string().describe('The job title the applicant is applying for.'),
  notes: z.string().describe('Any notes or comments about the applicant.'),
  cvText: z.string().describe('The text content extracted from the applicant\'s CV.'),
});

export type PredictApplicantStatusInput = z.infer<typeof PredictApplicantStatusInputSchema>;

const PredictApplicantStatusOutputSchema = z.object({
  predictedStatus: z.enum(['Pending', 'Approved', 'Rejected']).describe('The predicted approval status of the applicant.'),
  reason: z.string().describe('The reasoning behind the predicted status.'),
});

export type PredictApplicantStatusOutput = z.infer<typeof PredictApplicantStatusOutputSchema>;

export async function predictApplicantStatus(input: PredictApplicantStatusInput): Promise<PredictApplicantStatusOutput> {
  return predictApplicantStatusFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictApplicantStatusPrompt',
  input: {schema: PredictApplicantStatusInputSchema},
  output: {schema: PredictApplicantStatusOutputSchema},
  prompt: `You are an expert HR assistant responsible for predicting the approval status of job applicants.

  Based on the following information about the applicant, predict their approval status (Pending, Approved, or Rejected) and provide a brief reason for your prediction.

  Applicant Full Name: {{{fullName}}}
  Applicant Email: {{{email}}}
  Applicant Phone: {{{phone}}}
  Applicant Job Title: {{{jobTitle}}}
  Applicant Notes: {{{notes}}}
  Applicant CV Text: {{{cvText}}}

  Consider factors such as the applicant's qualifications, experience, and any relevant information provided in their notes and CV.

  Format your response as a JSON object with the following keys:
  - predictedStatus: (Pending, Approved, or Rejected)
  - reason: A brief explanation for the predicted status.
`,
});

const predictApplicantStatusFlow = ai.defineFlow(
  {
    name: 'predictApplicantStatusFlow',
    inputSchema: PredictApplicantStatusInputSchema,
    outputSchema: PredictApplicantStatusOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
