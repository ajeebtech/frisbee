import { anthropic } from '@ai-sdk/anthropic';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: anthropic('claude-3-5-sonnet-20241022'),
    system: `You are a fitness assistant. You help users find workout videos, manage their daily routine, and answer fitness questions. Be brief and practical.

You have access to two tools:
- search_videos(query: string): searches YouTube for workout videos
- update_routine(date: string, exercises: Exercise[]): updates the user's routine for a given day

Always confirm before calling update_routine. When searching videos, show results without asking for confirmation.`,
    messages,
    tools: {
      search_videos: {
        description: 'Searches YouTube for workout videos',
        parameters: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'The search query' },
          },
          required: ['query'],
        },
        execute: async ({ query }) => {
          // Placeholder: We will wire this to the YouTube API
          return { results: `Found videos for ${query}` };
        },
      },
      update_routine: {
        description: 'Updates the user\'s routine for a given day',
        parameters: {
          type: 'object',
          properties: {
            date: { type: 'string', description: 'The date to update (YYYY-MM-DD)' },
            exercises: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  sets: { type: 'number' },
                  reps: { type: 'number' },
                  duration_sec: { type: 'number' },
                },
              },
            },
          },
          required: ['date', 'exercises'],
        },
        execute: async ({ date, exercises }) => {
          // Placeholder: We will wire this to Supabase
          return { success: true, message: `Routine updated for ${date}` };
        },
      },
    },
  });

  return result.toDataStreamResponse();
}
