import { useState, useRef, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Microphone, MicrophoneSlash, PaperPlaneRight, Robot } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

type ModelType = 'gpt-4o' | 'gpt-4o-mini'
type ChatMode = 'text' | 'voice'

export function ScriptChat() {
  const [messages, setMessages] = useKV<ChatMessage[]>('script-chat-messages', [])
  const [inputValue, setInputValue] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedModel, setSelectedModel] = useState<ModelType>('gpt-4o')
  const [chatMode, setChatMode] = useState<ChatMode>('text')
  const [isListening, setIsListening] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('')
        
        setInputValue(transcript)
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
        toast.error('Voice input error. Please try again.')
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [])

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      toast.error('Voice input not supported in this browser')
      return
    }

    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      recognitionRef.current.start()
      setIsListening(true)
      toast.success('Listening...')
    }
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isGenerating) return

    const userMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      role: 'user',
      content: inputValue.trim(),
      timestamp: Date.now()
    }

    setMessages((current) => [...(current || []), userMessage])
    setInputValue('')
    setIsGenerating(true)

    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    }

    try {
      const promptText = `You are a professional script writer for content creators. Help the user create engaging video scripts.

User request: ${userMessage.content}

Provide helpful, actionable advice for script writing. If the user wants a script, generate one with a strong hook, engaging content, and clear CTA.`

      const response = await spark.llm(promptText, selectedModel, false)

      const assistantMessage: ChatMessage = {
        id: `${Date.now()}-assistant`,
        role: 'assistant',
        content: response,
        timestamp: Date.now()
      }

      setMessages((current) => [...(current || []), assistantMessage])
    } catch (error) {
      toast.error('Failed to generate response. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleClearChat = () => {
    setMessages([])
    toast.success('Chat cleared')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const safeMessages = messages || []

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)] gap-4">
      <Card className="p-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Model:</span>
              <Select value={selectedModel} onValueChange={(value: ModelType) => setSelectedModel(value)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gpt-4o">GPT-4o (Advanced)</SelectItem>
                  <SelectItem value="gpt-4o-mini">GPT-4o Mini (Fast)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Mode:</span>
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant={chatMode === 'text' ? 'default' : 'outline'}
                  onClick={() => setChatMode('text')}
                >
                  Text
                </Button>
                <Button
                  size="sm"
                  variant={chatMode === 'voice' ? 'default' : 'outline'}
                  onClick={() => setChatMode('voice')}
                >
                  Voice
                </Button>
              </div>
            </div>
          </div>

          <Button size="sm" variant="outline" onClick={handleClearChat}>
            Clear Chat
          </Button>
        </div>
      </Card>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="space-y-4">
            {safeMessages.length === 0 && (
              <div className="text-center py-12 space-y-4">
                <Robot className="w-16 h-16 mx-auto text-accent" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Start a conversation</h3>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Ask me to help you write a script, generate ideas, or improve your content. I'm here to assist!
                  </p>
                </div>
              </div>
            )}

            {safeMessages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {message.role === 'assistant' && <Robot className="w-4 h-4" />}
                    <span className="text-xs font-medium opacity-70">
                      {message.role === 'user' ? 'You' : 'AI Assistant'}
                    </span>
                  </div>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}

            {isGenerating && (
              <div className="flex gap-3 justify-start">
                <div className="max-w-[80%] rounded-lg p-4 bg-card border border-border">
                  <div className="flex items-center gap-2">
                    <Robot className="w-4 h-4 animate-pulse" />
                    <span className="text-sm text-muted-foreground">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={chatMode === 'voice' && isListening ? 'Listening...' : 'Ask me to help with your script...'}
              rows={3}
              className="resize-none"
              disabled={isGenerating}
            />
            <div className="flex flex-col gap-2">
              {chatMode === 'voice' && (
                <Button
                  size="icon"
                  variant={isListening ? 'default' : 'outline'}
                  onClick={toggleVoiceInput}
                  disabled={isGenerating}
                  className={isListening ? 'accent-glow' : ''}
                >
                  {isListening ? <Microphone className="w-5 h-5" /> : <MicrophoneSlash className="w-5 h-5" />}
                </Button>
              )}
              <Button
                size="icon"
                onClick={handleSendMessage}
                disabled={isGenerating || !inputValue.trim()}
                className="accent-glow-hover"
              >
                <PaperPlaneRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
