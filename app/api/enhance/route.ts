import { streamText } from 'ai'

export const maxDuration = 30

export async function POST(req: Request) {
  const { text, mode } = await req.json()

  if (!text) {
    return Response.json({ error: 'Text is required' }, { status: 400 })
  }

  const prompts: Record<string, string> = {
    professional: `Rewrite the following text in a professional, formal tone suitable for business communication. Maintain the core message but elevate the language:\n\n"${text}"`,
    casual: `Rewrite the following text in a casual, friendly tone. Make it conversational and approachable while keeping the main point:\n\n"${text}"`,
    creative: `Rewrite the following text in a creative, engaging way. Add vivid language, metaphors, or interesting phrasing while preserving the meaning:\n\n"${text}"`,
    concise: `Rewrite the following text to be more concise and direct. Remove unnecessary words while keeping all essential information:\n\n"${text}"`,
    expand: `Expand the following text with more detail, examples, and explanation. Make it more comprehensive:\n\n"${text}"`,
  }

  const prompt = prompts[mode] || prompts.professional

  const result = streamText({
    model: 'openai/gpt-4o',
    prompt,
    abortSignal: req.signal,
  })

  return result.toTextStreamResponse()
}
