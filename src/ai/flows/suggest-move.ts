'use server';
/**
 * @fileOverview AI suggests a move for the player in a Tic-Tac-Toe game.
 *
 * - suggestMove - A function that takes the current board state and suggests the best move.
 * - SuggestMoveInput - The input type for the suggestMove function.
 * - SuggestMoveOutput - The return type for the suggestMove function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMoveInputSchema = z.object({
  board: z
    .array(z.string())
    .length(9)
    .describe(
      'The current state of the Tic-Tac-Toe board. Each element is either \'X\', \'O\', or \'\'.'
    ),
  player: z.enum(['X', 'O']).describe('The player for whom to suggest a move.'),
});
export type SuggestMoveInput = z.infer<typeof SuggestMoveInputSchema>;

const SuggestMoveOutputSchema = z.object({
  move: z
    .number()
    .int()
    .min(0)
    .max(8)
    .describe('The index (0-8) of the suggested move on the board.'),
  reason: z.string().describe('The reason for suggesting this move.'),
});
export type SuggestMoveOutput = z.infer<typeof SuggestMoveOutputSchema>;

export async function suggestMove(input: SuggestMoveInput): Promise<SuggestMoveOutput> {
  return suggestMoveFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMovePrompt',
  input: {schema: SuggestMoveInputSchema},
  output: {schema: SuggestMoveOutputSchema},
  prompt: `You are an expert Tic-Tac-Toe player. Given the current board state and the player whose turn it is, suggest the best move for the player. Explain your reasoning.

Board:
{{#each board}}
{{this}}{{#if @index == 2 || @index == 5}}
{{/if}}{{#if @index < 8}}, {{/if}}{{/each}}

Player: {{{player}}}

Respond with a JSON object:
{
  "move": <index of the suggested move (0-8)>,
  "reason": <the reason for suggesting this move>
}
`,
});

const suggestMoveFlow = ai.defineFlow(
  {
    name: 'suggestMoveFlow',
    inputSchema: SuggestMoveInputSchema,
    outputSchema: SuggestMoveOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
