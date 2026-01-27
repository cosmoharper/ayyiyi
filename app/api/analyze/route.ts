import { generateText, Output } from 'ai'
import { z } from 'zod'

export const maxDuration = 30

export async function POST(req: Request) {
  const { text } = await req.json()

  if (!text) {
    return Response.json({ error: 'Text is required' }, { status: 400 })
  }

  try {
    const result = await generateText({
      model: 'openai/gpt-4o',
      prompt: `Analyze the following text and provide sentiment analysis, key themes, and a brief summary:

"${text}"`,
      output: Output.object({
        schema: z.object({
          sentiment: z.object({
            label: z.enum(['positive', 'negative', 'neutral', 'mixed']),
            score: z.number().min(0).max(100),
            explanation: z.string(),
          }),
          themes: z.array(z.string()),
          summary: z.string(),
          tone: z.string(),
          wordCount: z.number(),
        }),
      }),
    })

    return Response.json(result.output)
  } catch (error) {
    console.error('Error analyzing text:', error)
    return Response.json({ error: 'Failed to analyze text' }, { status: 500 })
  }
}
