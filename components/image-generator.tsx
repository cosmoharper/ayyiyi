'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ImageIcon, Loader2, Download, Sparkles, Info, ChevronDown } from 'lucide-react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { cn } from '@/lib/utils'

const styles = [
  { value: 'none', label: 'No specific style' },
  { value: 'photorealistic', label: 'Photorealistic' },
  { value: 'anime', label: 'Anime' },
  { value: 'digital-art', label: 'Digital Art' },
  { value: 'oil-painting', label: 'Oil Painting' },
  { value: 'watercolor', label: 'Watercolor' },
  { value: 'sketch', label: 'Pencil Sketch' },
  { value: '3d-render', label: '3D Render' },
  { value: 'pixel-art', label: 'Pixel Art' },
]

export function ImageGenerator() {
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('none')
  const [infoOpen, setInfoOpen] = useState(false)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsLoading(true)
    setError(null)
    setImageUrl(null)

    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt, 
          style: style !== 'none' ? style : undefined 
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate image')
      }

      const data = await response.json()
      setImageUrl(data.imageUrl)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownload = async () => {
    if (!imageUrl) return
    
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = `ayyiyi-${Date.now()}.png`
    link.target = '_blank'
    link.click()
  }

  return (
    <Card className="bg-card overflow-hidden">
      <Collapsible open={infoOpen} onOpenChange={setInfoOpen}>
        <CollapsibleTrigger asChild>
          <button className="w-full flex items-center justify-between px-6 py-3 border-b border-border hover:bg-secondary/50 transition-colors text-left">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Info className="w-4 h-4 text-primary" />
              Learn what Image AI can do
            </div>
            <ChevronDown className={cn("w-4 h-4 transition-transform", infoOpen && "rotate-180")} />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="px-6 py-3 bg-secondary/30 border-b border-border text-sm space-y-2">
            <p className="font-medium text-foreground">Image AI can create:</p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Photorealistic images of people, places, and objects</li>
              <li>Artistic illustrations in various styles (anime, watercolor, oil painting)</li>
              <li>Product mockups and concept designs</li>
              <li>Fantasy and sci-fi scenes</li>
              <li>Logos and brand visuals</li>
              <li>Abstract art and patterns</li>
            </ul>
            <p className="font-medium text-foreground pt-2">Prompt tips:</p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Be descriptive: "A golden retriever playing in autumn leaves"</li>
              <li>Add details: lighting, mood, colors, camera angle</li>
              <li>Combine styles with subjects for unique results</li>
            </ul>
          </div>
        </CollapsibleContent>
      </Collapsible>
      <div className="p-6 space-y-4">
        <div className="flex flex-col gap-3">
          <Input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the image you want to create..."
            onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleGenerate()}
          />
          <div className="flex gap-3">
            <Select value={style} onValueChange={setStyle}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select style" />
              </SelectTrigger>
              <SelectContent>
                {styles.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button 
              onClick={handleGenerate} 
              disabled={isLoading || !prompt.trim()}
              className="flex-1"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="aspect-square rounded-lg border border-border bg-muted flex items-center justify-center overflow-hidden relative">
          {imageUrl ? (
            <>
              <img
                src={imageUrl || "/placeholder.svg"}
                alt={prompt}
                className="w-full h-full object-cover"
              />
              <Button
                size="icon"
                variant="secondary"
                className="absolute bottom-3 right-3"
                onClick={handleDownload}
              >
                <Download className="w-4 h-4" />
              </Button>
            </>
          ) : isLoading ? (
            <div className="flex flex-col items-center gap-3 text-muted-foreground">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
              <p className="text-sm">Creating your masterpiece...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center gap-2 text-destructive">
              <p className="text-sm">{error}</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 text-muted-foreground">
              <ImageIcon className="w-12 h-12" />
              <p className="text-sm">Your AI-generated image will appear here</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
