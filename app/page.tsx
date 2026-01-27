'use client'

import { useState } from 'react'
import { AIChat } from '@/components/ai-chat'
import { ImageGenerator } from '@/components/image-generator'
import { TextAnalyzer } from '@/components/text-analyzer'
import { WritingAssistant } from '@/components/writing-assistant'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { 
  MessageSquare, 
  ImageIcon, 
  BarChart3, 
  Wand2,
  Sparkles
} from 'lucide-react'

const tabs = [
  { id: 'chat', label: 'AI Chat', icon: MessageSquare, description: 'Chat with AyYiYi' },
  { id: 'image', label: 'Image AI', icon: ImageIcon, description: 'Generate images' },
  { id: 'analyze', label: 'Analyzer', icon: BarChart3, description: 'Sentiment & themes' },
  { id: 'writing', label: 'Writer', icon: Wand2, description: 'Enhance text' },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState('chat')

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold text-foreground tracking-tight">
              AyYiYi<span className="text-primary">.ai</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-md mx-auto text-balance">
            Your all-in-one AI playground. Chat, create, analyze, and enhance.
          </p>
        </header>

        <nav className="mb-6">
          <div className="grid grid-cols-4 gap-2 p-1 bg-muted rounded-xl">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <Button
                  key={tab.id}
                  variant="ghost"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex flex-col h-auto py-3 gap-1 rounded-lg transition-all',
                    activeTab === tab.id
                      ? 'bg-card text-primary shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-transparent'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </Button>
              )
            })}
          </div>
        </nav>

        <div className="relative">
          <div className={cn(activeTab !== 'chat' && 'hidden')}>
            <AIChat />
          </div>
          <div className={cn(activeTab !== 'image' && 'hidden')}>
            <ImageGenerator />
          </div>
          <div className={cn(activeTab !== 'analyze' && 'hidden')}>
            <TextAnalyzer />
          </div>
          <div className={cn(activeTab !== 'writing' && 'hidden')}>
            <WritingAssistant />
          </div>
        </div>

        <footer className="mt-8 text-center text-sm text-muted-foreground">
          <p>Powered by AI. Built with care.</p>
        </footer>
      </div>
    </main>
  )
}
