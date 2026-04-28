'use server';
/**
 * @fileOverview A Genkit flow for generating personalized spiritual activity ideas for children.
 *
 * - personalizedSpiritualSpark - A function that generates a spiritual activity idea.
 * - PersonalizedSpiritualSparkInput - The input type for the personalizedSpiritualSpark function.
 * - PersonalizedSpiritualSparkOutput - The return type for the personalizedSpiritualSpark function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSpiritualSparkInputSchema = z.object({
  childAge: z.number().int().min(3).max(12).describe("The child's age in years."),
  virtueToFocus: z.string().describe('The specific virtue to focus on for the activity.'),
});
export type PersonalizedSpiritualSparkInput = z.infer<typeof PersonalizedSpiritualSparkInputSchema>;

const PersonalizedSpiritualSparkOutputSchema = z.object({
  activityIdea: z.string().describe('A short, engaging devotional prompt or activity idea.'),
});
export type PersonalizedSpiritualSparkOutput = z.infer<typeof PersonalizedSpiritualSparkOutputSchema>;

export async function personalizedSpiritualSpark(input: PersonalizedSpiritualSparkInput): Promise<PersonalizedSpiritualSparkOutput> {
  return personalizedSpiritualSparkFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedSpiritualSparkPrompt',
  input: {schema: PersonalizedSpiritualSparkInputSchema},
  output: {schema: PersonalizedSpiritualSparkOutputSchema},
  prompt: `You are an expert in creating engaging and age-appropriate spiritual activities for children, specifically for the "Cristo Para Crianças" kit.

Based on the following information, generate a short, creative, and inspiring activity idea or devotional prompt for a child.

Child's Age: {{{childAge}}}
Virtue to Focus On: {{{virtueToFocus}}}

The activity should be easy to understand and implement for a child of this age, and it should help them explore the given virtue in a fun and meaningful way. Keep the response concise and directly provide the activity idea in the 'activityIdea' field.`,
});

const personalizedSpiritualSparkFlow = ai.defineFlow(
  {
    name: 'personalizedSpiritualSparkFlow',
    inputSchema: PersonalizedSpiritualSparkInputSchema,
    outputSchema: PersonalizedSpiritualSparkOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
