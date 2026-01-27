import { useState, useEffect, useRef } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  GraduationCap,
  Robot,
  Microphone,
  MicrophoneSlash,
  X,
  Minus,
  Play,
  CheckCircle,
  Lightning,
  Compass,
  ArrowRight,
  Rocket,
  ListChecks,
  FileText
} from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useKV } from '@github/spark/hooks'
import { toast } from 'sonner'
import { ToolName } from '@/lib/types'
import { cn } from '@/lib/utils'
import { WorkflowTemplates } from '@/components/WorkflowTemplates'

interface DojoConfig {
  isSetup: boolean
  requireConfirmation: boolean
  category: string
  workflow: string
  guardrails: string
}

interface DojoMessage {
  id: string
  role: 'user' | 'dojo'
  content: string
  timestamp: number
  action?: {
    type: 'navigate' | 'generate' | 'analyze' | 'workflow'
    target?: ToolName
    workflowId?: string
    status: 'pending' | 'executing' | 'complete'
  }
}

interface DojoFloatingModalProps {
  onNavigate?: (tool: ToolName) => void
  onOpenFullDojo?: () => void
}

export function DojoFloatingModal({ onNavigate, onOpenFullDojo }: DojoFloatingModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [commandInput, setCommandInput] = useState('')
  const [messages, setMessages] = useState<DojoMessage[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [activeTab, setActiveTab] = useState<'chat' | 'workflows'>('chat')
  
  const [dojoConfig] = useKV<DojoConfig>('dojo-config', {
    isSetup: false,
    requireConfirmation: true,
    category: '',
    workflow: '',
    guardrails: ''
  })
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const toggleOpen = () => {
    if (!dojoConfig?.isSetup) {
      toast.error('Please configure Dojo first')
      onOpenFullDojo?.()
      return
    }
    setIsOpen(!isOpen)
    setIsMinimized(false)
  }

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized)
  }

  const toggleListening = () => {
    setIsListening(!isListening)
    if (!isListening) {
      toast.success('Voice mode activated')
    } else {
      toast.info('Voice mode deactivated')
    }
  }

  const simulateDojoResponse = async (userCommand: string) => {
    setIsProcessing(true)
    
    const userMessage: DojoMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: userCommand,
      timestamp: Date.now()
    }
    
    setMessages((prev) => [...prev, userMessage])

    await new Promise(resolve => setTimeout(resolve, 800))

    const lowerCommand = userCommand.toLowerCase()
    let dojoResponse: DojoMessage
    let navigationTarget: ToolName | undefined

    if (lowerCommand.includes('script') || lowerCommand.includes('write')) {
      navigationTarget = 'script'
      dojoResponse = {
        id: (Date.now() + 1).toString(),
        role: 'dojo',
        content: "I'll take you to the Script tool. Navigating now...",
        timestamp: Date.now() + 1,
        action: {
          type: 'navigate',
          target: 'script',
          status: 'pending'
        }
      }
    } else if (lowerCommand.includes('storyboard') || lowerCommand.includes('scene')) {
      navigationTarget = 'storyboard'
      dojoResponse = {
        id: (Date.now() + 1).toString(),
        role: 'dojo',
        content: "Opening Storyboarding...",
        timestamp: Date.now() + 1,
        action: {
          type: 'navigate',
          target: 'storyboard',
          status: 'pending'
        }
      }
    } else if (lowerCommand.includes('generate') || lowerCommand.includes('create video')) {
      navigationTarget = 'generate'
      dojoResponse = {
        id: (Date.now() + 1).toString(),
        role: 'dojo',
        content: "Taking you to Generate...",
        timestamp: Date.now() + 1,
        action: {
          type: 'navigate',
          target: 'generate',
          status: 'pending'
        }
      }
    } else if (lowerCommand.includes('clone') || lowerCommand.includes('avatar')) {
      navigationTarget = 'clone'
      dojoResponse = {
        id: (Date.now() + 1).toString(),
        role: 'dojo',
        content: "Opening My Clone...",
        timestamp: Date.now() + 1,
        action: {
          type: 'navigate',
          target: 'clone',
          status: 'pending'
        }
      }
    } else if (lowerCommand.includes('music') || lowerCommand.includes('audio')) {
      navigationTarget = 'music'
      dojoResponse = {
        id: (Date.now() + 1).toString(),
        role: 'dojo',
        content: "Opening Music library...",
        timestamp: Date.now() + 1,
        action: {
          type: 'navigate',
          target: 'music',
          status: 'pending'
        }
      }
    } else if (lowerCommand.includes('search') || lowerCommand.includes('find')) {
      navigationTarget = 'search'
      dojoResponse = {
        id: (Date.now() + 1).toString(),
        role: 'dojo',
        content: "Taking you to Search...",
        timestamp: Date.now() + 1,
        action: {
          type: 'navigate',
          target: 'search',
          status: 'pending'
        }
      }
    } else if (lowerCommand.includes('analytics') || lowerCommand.includes('performance')) {
      navigationTarget = 'attribution'
      dojoResponse = {
        id: (Date.now() + 1).toString(),
        role: 'dojo',
        content: "Opening Attribution...",
        timestamp: Date.now() + 1,
        action: {
          type: 'navigate',
          target: 'attribution',
          status: 'pending'
        }
      }
    } else if (lowerCommand.includes('brand') || lowerCommand.includes('partnership')) {
      navigationTarget = 'brand-connect'
      dojoResponse = {
        id: (Date.now() + 1).toString(),
        role: 'dojo',
        content: "Navigating to Brand Connect...",
        timestamp: Date.now() + 1,
        action: {
          type: 'navigate',
          target: 'brand-connect',
          status: 'pending'
        }
      }
    } else {
      dojoResponse = {
        id: (Date.now() + 1).toString(),
        role: 'dojo',
        content: "I can help you navigate the platform or run automated workflows. Try saying 'Create a new script' or check the Workflows tab.",
        timestamp: Date.now() + 1
      }
    }

    setMessages((prev) => [...prev, dojoResponse])

    if (navigationTarget && dojoResponse.action) {
      if (dojoConfig?.requireConfirmation) {
        dojoResponse.action.status = 'pending'
      } else {
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        setMessages((prev) => 
          prev.map(msg => 
            msg.id === dojoResponse.id && msg.action
              ? { ...msg, action: { ...msg.action, status: 'executing' as const } }
              : msg
          )
        )

        await new Promise(resolve => setTimeout(resolve, 500))
        
        if (onNavigate) {
          onNavigate(navigationTarget)
          toast.success(`Navigated to ${navigationTarget}`)
        }

        setMessages((prev) => 
          prev.map(msg => 
            msg.id === dojoResponse.id && msg.action
              ? { ...msg, action: { ...msg.action, status: 'complete' as const } }
              : msg
          )
        )
      }
    }

    setIsProcessing(false)
  }

  const handleExecuteCommand = async () => {
    if (!commandInput.trim()) return
    
    await simulateDojoResponse(commandInput)
    setCommandInput('')
  }

  const handleConfirmAction = async (messageId: string) => {
    const message = messages.find(m => m.id === messageId)
    if (!message?.action?.target) return

    setMessages((prev) =>
      prev.map(msg =>
        msg.id === messageId && msg.action
          ? { ...msg, action: { ...msg.action, status: 'executing' as const } }
          : msg
      )
    )

    await new Promise(resolve => setTimeout(resolve, 1000))

    if (onNavigate) {
      onNavigate(message.action.target)
      toast.success(`Navigated to ${message.action.target}`)
    }

    setMessages((prev) =>
      prev.map(msg =>
        msg.id === messageId && msg.action
          ? { ...msg, action: { ...msg.action, status: 'complete' as const } }
          : msg
      )
    )
  }

  const handleCancelAction = (messageId: string) => {
    setMessages((prev) => prev.filter(msg => msg.id !== messageId))
    toast.info('Action cancelled')
  }

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={toggleOpen}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all flex items-center justify-center group"
          >
            <GraduationCap className="w-8 h-8 text-white" weight="duotone" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={cn(
              "fixed bottom-6 right-6 z-50 bg-card border border-border shadow-2xl rounded-2xl overflow-hidden",
              isMinimized ? "w-80" : "w-[420px]"
            )}
            style={{ maxHeight: isMinimized ? '60px' : '650px' }}
          >
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-white" weight="duotone" />
                <div>
                  <h3 className="text-white font-bold text-sm">Dojo Assistant</h3>
                  <p className="text-white/80 text-xs">Your AI workflow helper</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMinimize}
                  className="w-8 h-8 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Minus className="w-4 h-4 text-white" weight="bold" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-white" weight="bold" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <div className="flex flex-col h-full" style={{ height: '590px' }}>
                <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'chat' | 'workflows')} className="flex flex-col flex-1">
                  <TabsList className="w-full rounded-none border-b border-border">
                    <TabsTrigger value="chat" className="flex-1 gap-2">
                      <Robot className="w-4 h-4" weight="duotone" />
                      Chat
                    </TabsTrigger>
                    <TabsTrigger value="workflows" className="flex-1 gap-2">
                      <ListChecks className="w-4 h-4" weight="duotone" />
                      Workflows
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="chat" className="flex-1 flex flex-col m-0 data-[state=inactive]:hidden">
                    <ScrollArea className="flex-1 p-4">
                      <div className="space-y-3">
                        {messages.length === 0 ? (
                          <div className="text-center py-8">
                            <Robot className="w-12 h-12 text-muted-foreground mx-auto mb-3" weight="duotone" />
                            <p className="text-sm text-muted-foreground mb-1">No messages yet</p>
                            <p className="text-xs text-muted-foreground">Try: "Create a new script"</p>
                          </div>
                        ) : (
                          messages.map((message) => (
                            <div
                              key={message.id}
                              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                              <div
                                className={`max-w-[85%] rounded-xl px-3 py-2 ${
                                  message.role === 'user'
                                    ? 'bg-accent text-accent-foreground'
                                    : 'bg-muted text-foreground'
                                }`}
                              >
                                <p className="text-xs">{message.content}</p>
                                
                                {message.action && (
                                  <div className="mt-2 pt-2 border-t border-border/50">
                                    <div className="flex items-center gap-1 mb-1">
                                      <Compass className="w-3 h-3" weight="duotone" />
                                      <span className="text-[10px] font-semibold">
                                        {message.action.status === 'pending' && 'Pending'}
                                        {message.action.status === 'executing' && 'Executing...'}
                                        {message.action.status === 'complete' && 'Complete'}
                                      </span>
                                    </div>
                                    
                                    {message.action.status === 'pending' && dojoConfig?.requireConfirmation && (
                                      <div className="flex gap-1 mt-1">
                                        <Button
                                          size="sm"
                                          onClick={() => handleConfirmAction(message.id)}
                                          className="h-6 text-[10px] px-2 bg-green-500 hover:bg-green-600 text-white"
                                        >
                                          Confirm
                                        </Button>
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          onClick={() => handleCancelAction(message.id)}
                                          className="h-6 text-[10px] px-2"
                                        >
                                          Cancel
                                        </Button>
                                      </div>
                                    )}
                                    
                                    {message.action.status === 'complete' && (
                                      <CheckCircle className="w-3 h-3 text-green-500 mt-1" weight="fill" />
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))
                        )}
                        <div ref={messagesEndRef} />
                      </div>
                    </ScrollArea>

                    <div className="p-4 border-t border-border space-y-3">
                      <div className="flex justify-center">
                        <button
                          onClick={toggleListening}
                          className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                            isListening
                              ? 'bg-gradient-to-br from-red-500 to-pink-500 shadow-lg shadow-red-500/50 animate-pulse'
                              : 'bg-gradient-to-br from-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/50'
                          )}
                        >
                          {isListening ? (
                            <MicrophoneSlash className="w-6 h-6 text-white" weight="fill" />
                          ) : (
                            <Microphone className="w-6 h-6 text-white" weight="fill" />
                          )}
                        </button>
                      </div>

                      {isListening && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex gap-1 justify-center"
                        >
                          {[0, 1, 2, 3].map((i) => (
                            <motion.div
                              key={i}
                              className="w-1 bg-accent rounded-full"
                              animate={{
                                height: ['6px', '18px', '6px'],
                              }}
                              transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                delay: i * 0.1,
                              }}
                            />
                          ))}
                        </motion.div>
                      )}

                      <div className="flex gap-2">
                        <Input
                          placeholder="Type a command..."
                          value={commandInput}
                          onChange={(e) => setCommandInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !isProcessing) {
                              handleExecuteCommand()
                            }
                          }}
                          disabled={isProcessing}
                          className="text-xs"
                        />
                        <Button 
                          onClick={handleExecuteCommand} 
                          disabled={!commandInput.trim() || isProcessing}
                          size="sm"
                          className="shrink-0"
                        >
                          <Play className="w-3 h-3" weight="fill" />
                        </Button>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={onOpenFullDojo}
                        className="w-full text-xs gap-1"
                      >
                        Open Full Dojo
                        <ArrowRight className="w-3 h-3" />
                      </Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="workflows" className="flex-1 m-0 overflow-hidden data-[state=inactive]:hidden">
                    <WorkflowTemplates onNavigate={onNavigate} compact />
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
