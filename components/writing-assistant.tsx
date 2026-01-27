'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Loader2, Wand2, Copy, Check, Briefcase, Coffee, Palette, Minimize2, Maximize2, Info, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

const modes = [
  { id: 'professional', label: 'Professional', icon: Briefcase, description: 'Formal & business-ready' },
  { id: 'casual', label: 'Casual', icon: Coffee, description: 'Friendly & conversational' },
  { id: 'creative', label: 'Creative', icon: Palette, description: 'Vivid & engaging' },
  { id: 'concise', label: 'Concise', icon: Minimize2, description: 'Short & direct' },
  { id: 'expand', label: 'Expand', icon: Maximize2, description: 'More detailed' },
]

export function WritingAssistant() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [infoOpen, setInfoOpen] = useState(false)
  const [selectedMode, setSelectedMode] = useState('professional')
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleEnhance = async () => {
    if (!input.trim()) return

    setIsLoading(true)
    setError(null)
    setOutput('')

    try {
      const response = await fetch('/api/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, mode: selectedMode }),
      })

      if (!response.ok) {
        throw new Error('Failed to enhance text')
      }

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No reader')

      const decoder = new TextDecoder()
      let result = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        result += decoder.decode(value, { stream: true })
        setOutput(result)
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="bg-card overflow-hidden">
      <Collapsible open={infoOpen} onOpenChange={setInfoOpen}>
        <CollapsibleTrigger asChild>
          <button className="w-full flex items-center justify-between px-6 py-3 border-b border-border hover:bg-secondary/50 transition-colors text-left">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Info className="w-4 h-4 text-primary" />
              Learn what Writing Assistant can do
            </div>
            <ChevronDown className={cn("w-4 h-4 transition-transform", infoOpen && "rotate-180")} />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="px-6 py-3 bg-secondary/30 border-b border-border text-sm space-y-2">
            <p className="font-medium text-foreground">Transform your writing with 5 modes:</p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li><strong>Professional</strong> - Polished, formal language perfect for business emails, reports, and proposals</li>
              <li><strong>Casual</strong> - Friendly, conversational tone for social media, blogs, and informal communication</li>
              <li><strong>Creative</strong> - Vivid, engaging writing with metaphors and descriptive language</li>
              <li><strong>Concise</strong> - Trim the fluff and get straight to the point while keeping the meaning</li>
              <li><strong>Expand</strong> - Add more detail, examples, and depth to your content</li>
            </ul>
            <p className="font-medium text-foreground pt-2">Perfect for:</p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Rewriting emails before sending</li>
              <li>Improving essay or article drafts</li>
              <li>Converting technical content for different audiences</li>
              <li>Making social posts more engaging</li>
            </ul>
          </div>
        </CollapsibleContent>
      </Collapsible>
      <div className="p-6 space-y-4">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter the text you want to enhance or rewrite..."
          rows={4}
          className="resize-none"
        />

        <div className="grid grid-cols-5 gap-2">
          {modes.map((mode) => {
            const Icon = mode.icon
            return (
              <button
                key={mode.id}
                onClick={() => setSelectedMode(mode.id)}
                className={cn(
                  'flex flex-col items-center gap-1 p-3 rounded-lg border transition-all text-center',
                  selectedMode === mode.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{mode.label}</span>
              </button>
            )
          })}
        </div>

        <Button 
          onClick={handleEnhance} 
          disabled={isLoading || !input.trim()}
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Enhancing...
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4 mr-2" />
              Enhance Writing
            </>
          )}
        </Button>

        {error && (
          <div className="p-4 rounded-lg bg-destructive/10 text-destructive text-sm">
            {error}
          </div>
        )}

        {(output || isLoading) && (
          <div className="relative">
            <div className="p-4 rounded-lg bg-secondary/50 min-h-[100px]">
              {output ? (
                <p className="text-sm whitespace-pre-wrap">{output}</p>
              ) : (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm">Writing...</span>
                </div>
              )}
            </div>
            {output && (
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-2 right-2"
                onClick={handleCopy}
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}
