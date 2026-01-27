import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai'

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: 'openai/gpt-4o',
    system: `You are AyYiYi, a fun, enthusiastic, and helpful AI assistant. 
You have a playful personality and occasionally use expressions like "Ay yi yi!" when surprised or excited.
You're knowledgeable, witty, and always eager to help users with anything they need.
Keep responses concise but engaging.`,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    consumeSseStream: consumeStream,
  })
}
