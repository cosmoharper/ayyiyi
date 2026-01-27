'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, BarChart3, Smile, Meh, Frown, AlertCircle, Info, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

interface AnalysisResult {
  sentiment: {
    label: 'positive' | 'negative' | 'neutral' | 'mixed'
    score: number
    explanation: string
  }
  themes: string[]
  summary: string
  tone: string
  wordCount: number
}

const sentimentIcons = {
  positive: Smile,
  negative: Frown,
  neutral: Meh,
  mixed: AlertCircle,
}

const sentimentColors = {
  positive: 'text-green-500',
  negative: 'text-red-500',
  neutral: 'text-muted-foreground',
  mixed: 'text-amber-500',
}

export function TextAnalyzer() {
  const [text, setText] = useState('')
  const [infoOpen, setInfoOpen] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async () => {
    if (!text.trim()) return

    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })

      if (!response.ok) {
        throw new Error('Failed to analyze text')
      }

      const data = await response.json()
      setResult(data)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const SentimentIcon = result ? sentimentIcons[result.sentiment.label] : null

  return (
    <Card className="bg-card overflow-hidden">
      <Collapsible open={infoOpen} onOpenChange={setInfoOpen}>
        <CollapsibleTrigger asChild>
          <button className="w-full flex items-center justify-between px-6 py-3 border-b border-border hover:bg-secondary/50 transition-colors text-left">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Info className="w-4 h-4 text-primary" />
              Learn what Text Analyzer can do
            </div>
            <ChevronDown className={cn("w-4 h-4 transition-transform", infoOpen && "rotate-180")} />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="px-6 py-3 bg-secondary/30 border-b border-border text-sm space-y-2">
            <p className="font-medium text-foreground">Text Analyzer provides:</p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li><strong>Sentiment Analysis</strong> - Detects if text is positive, negative, neutral, or mixed with confidence scores</li>
              <li><strong>Key Themes</strong> - Identifies main topics and subjects in your text</li>
              <li><strong>Tone Detection</strong> - Recognizes the emotional tone (formal, casual, urgent, etc.)</li>
              <li><strong>Summary</strong> - Provides a brief summary of the content</li>
              <li><strong>Word Count</strong> - Quick statistics about your text</li>
            </ul>
            <p className="font-medium text-foreground pt-2">Great for analyzing:</p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Customer reviews and feedback</li>
              <li>Social media posts and comments</li>
              <li>Emails and professional communications</li>
              <li>Articles and blog posts</li>
            </ul>
          </div>
        </CollapsibleContent>
      </Collapsible>
      <div className="p-6 space-y-4">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or type text to analyze its sentiment, themes, and more..."
          rows={5}
          className="resize-none"
        />
        
        <Button 
          onClick={handleAnalyze} 
          disabled={isLoading || !text.trim()}
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <BarChart3 className="w-4 h-4 mr-2" />
              Analyze Text
            </>
          )}
        </Button>

        {error && (
          <div className="p-4 rounded-lg bg-destructive/10 text-destructive text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="space-y-4 pt-4 border-t border-border">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {SentimentIcon && (
                  <SentimentIcon className={cn('w-8 h-8', sentimentColors[result.sentiment.label])} />
                )}
                <div>
                  <p className="font-medium capitalize">{result.sentiment.label}</p>
                  <p className="text-xs text-muted-foreground">Confidence: {result.sentiment.score}%</p>
                </div>
              </div>
              <div className="ml-auto text-right">
                <p className="font-medium">{result.wordCount}</p>
                <p className="text-xs text-muted-foreground">Words</p>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Explanation</p>
              <p className="text-sm text-muted-foreground">{result.sentiment.explanation}</p>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Tone</p>
              <Badge variant="secondary">{result.tone}</Badge>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Key Themes</p>
              <div className="flex flex-wrap gap-2">
                {result.themes.map((theme, i) => (
                  <Badge key={i} variant="outline">{theme}</Badge>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Summary</p>
              <p className="text-sm text-muted-foreground">{result.summary}</p>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
