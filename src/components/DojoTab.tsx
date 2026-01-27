import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { WorkflowTemplates } from '@/components/WorkflowTemplates'
import { 
  GraduationCap,
  Robot,
  Sparkle,
  ChartLine,
  CheckCircle,
  Lightning,
  Brain,
  Microphone,
  MicrophoneSlash,
  Upload,
  Star,
  Gear,
  TrendUp,
  FileText,
  Rocket,
  ArrowRight,
  Play,
  Compass
} from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useKV } from '@github/spark/hooks'
import { toast } from 'sonner'
import { ToolName } from '@/lib/types'

type OnboardingStep = 'welcome' | 'upload' | 'workflow' | 'guardrails' | 'category' | 'complete'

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
    type: 'navigate' | 'generate' | 'analyze'
    target?: ToolName
    status: 'pending' | 'executing' | 'complete'
  }
}

interface DojoTabProps {
  onNavigate?: (tool: ToolName) => void
}

const influencerCategories = [
  'Lifestyle & Fashion', 'Beauty & Skincare', 'Tech & Gadgets', 
  'Food & Cooking', 'Fitness & Wellness', 'Gaming & Entertainment',
  'Business & Finance', 'Education & Learning', 'Travel & Adventure'
]

const capabilities = [
  {
    icon: Brain,
    title: 'Learns Your Voice',
    description: 'Analyzes your content to understand your unique style, hooks, and editing patterns',
    color: 'from-purple-500 to-pink-500',
    iconColor: 'text-purple-400'
  },
  {
    icon: Robot,
    title: 'Automates Workflows',
    description: 'Navigates tabs, generates content, and streamlines repetitive tasks',
    color: 'from-blue-500 to-cyan-500',
    iconColor: 'text-blue-400'
  },
  {
    icon: Sparkle,
    title: 'Personalizes Actions',
    description: 'Adapts to your preferences and gets smarter with every interaction',
    color: 'from-emerald-500 to-teal-500',
    iconColor: 'text-emerald-400'
  }
]

const stats = [
  { label: 'Time Saved', value: '27.5hrs', sublabel: 'per week', icon: ChartLine, color: 'text-blue-400' },
  { label: 'Content Output', value: '15x', sublabel: 'increase', icon: TrendUp, color: 'text-purple-400' },
  { label: 'Automation Rate', value: '94%', sublabel: 'tasks automated', icon: Rocket, color: 'text-emerald-400' }
]

export function DojoTab({ onNavigate }: DojoTabProps) {
  const [dojoConfig, setDojoConfig] = useKV<DojoConfig>('dojo-config', {
    isSetup: false,
    requireConfirmation: true,
    category: '',
    workflow: '',
    guardrails: ''
  })

  const [isVoiceDialogOpen, setIsVoiceDialogOpen] = useState(false)
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false)
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>('welcome')
  const [isListening, setIsListening] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [workflowDescription, setWorkflowDescription] = useState('')
  const [guardrailsText, setGuardrailsText] = useState('')
  const [commandInput, setCommandInput] = useState('')
  const [messages, setMessages] = useState<DojoMessage[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const startOnboarding = () => {
    setIsOnboardingOpen(true)
    setOnboardingStep('welcome')
  }

  const nextStep = () => {
    const steps: OnboardingStep[] = ['welcome', 'upload', 'workflow', 'guardrails', 'category', 'complete']
    const currentIndex = steps.indexOf(onboardingStep)
    if (currentIndex < steps.length - 1) {
      setOnboardingStep(steps[currentIndex + 1])
    }
  }

  const completeOnboarding = () => {
    setDojoConfig((current) => ({
      isSetup: true,
      requireConfirmation: current?.requireConfirmation ?? true,
      category: selectedCategory,
      workflow: workflowDescription,
      guardrails: guardrailsText
    }))
    setIsOnboardingOpen(false)
    toast.success('Dojo configured successfully! Your AI assistant is ready.')
  }

  const toggleVoiceAgent = () => {
    if (!dojoConfig?.isSetup) {
      toast.error('Please complete onboarding first')
      startOnboarding()
      return
    }
    setIsVoiceDialogOpen(!isVoiceDialogOpen)
  }

  const toggleListening = () => {
    setIsListening(!isListening)
    if (!isListening) {
      toast.success('Voice mode activated - speak your command')
    } else {
      toast.info('Voice mode deactivated')
    }
  }

  const toggleConfirmation = () => {
    setDojoConfig((current) => ({
      isSetup: current?.isSetup ?? false,
      category: current?.category ?? '',
      workflow: current?.workflow ?? '',
      guardrails: current?.guardrails ?? '',
      requireConfirmation: !current?.requireConfirmation
    }))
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
        content: "I'll navigate you to the Script tool where you can create new scripts. Navigating now...",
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
        content: "Opening the Storyboarding tool to help you visualize your scenes...",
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
        content: "Taking you to the Generate tool where you can create AI-powered content...",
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
        content: "Directing you to My Clone where you can manage your AI avatar...",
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
        content: "Opening the Music library for you...",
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
        content: "Taking you to Search to help you find what you need...",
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
        content: "Opening Attribution to show you your performance metrics...",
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
        content: "Navigating to Brand Connect for partnership opportunities...",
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
        content: "I understand you want help with that. Could you be more specific? For example, try saying 'Create a new script' or 'Show me analytics'.",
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
    <div className="container mx-auto px-6 py-8 max-w-7xl space-y-10">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-orange-500/20 border border-purple-500/30 p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(168,85,247,0.4),transparent_50%),radial-gradient(circle_at_70%_50%,rgba(236,72,153,0.3),transparent_50%)]" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Badge className="bg-purple-500 text-white gap-1 border-0">
              <Lightning className="w-3 h-3" weight="fill" />
              AI-Powered Assistant
            </Badge>
            <Badge className="bg-orange-500 text-white gap-1 border-0">
              <Star className="w-3 h-3" weight="fill" />
              Voice Enabled
            </Badge>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-3 flex items-center gap-3">
            <GraduationCap className="w-10 h-10" weight="duotone" />
            Welcome to the Dojo
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mb-6">
            Your personal AI assistant that learns your workflow, automates repetitive tasks, and gets smarter with every interaction. Train it once, scale forever.
          </p>
          <div className="flex gap-3">
            {!dojoConfig?.isSetup ? (
              <Button 
                onClick={startOnboarding}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white gap-2"
              >
                <Rocket className="w-4 h-4" weight="fill" />
                Start Training Dojo
              </Button>
            ) : (
              <Button 
                onClick={toggleVoiceAgent}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white gap-2"
              >
                <Microphone className="w-4 h-4" weight="fill" />
                Launch Voice Agent
              </Button>
            )}
            <Button variant="outline" className="gap-2" onClick={() => setIsOnboardingOpen(true)}>
              <Gear className="w-4 h-4" />
              {dojoConfig?.isSetup ? 'Reconfigure' : 'Settings'}
            </Button>
          </div>
        </div>
      </div>

      {dojoConfig?.isSetup && (
        <Card className="p-6 bg-card border-border">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-foreground mb-1">Automation Settings</h3>
              <p className="text-sm text-muted-foreground">Control how Dojo assists you</p>
            </div>
            <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
              <CheckCircle className="w-3 h-3 mr-1" weight="fill" />
              Configured
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <Label className="font-semibold text-foreground">Require Confirmation</Label>
                  <p className="text-xs text-muted-foreground mt-1">Ask before executing actions</p>
                </div>
                <Switch 
                  checked={dojoConfig?.requireConfirmation ?? true} 
                  onCheckedChange={toggleConfirmation}
                />
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <Label className="font-semibold text-foreground">Category</Label>
                <p className="text-sm text-muted-foreground mt-1">{dojoConfig?.category || 'Not set'}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-muted/30 rounded-lg">
                <Label className="font-semibold text-foreground">Workflow Style</Label>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{dojoConfig?.workflow || 'Not set'}</p>
              </div>
              <div className="p-3 bg-muted/30 rounded-lg">
                <Label className="font-semibold text-foreground">Guardrails</Label>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{dojoConfig?.guardrails || 'Not set'}</p>
              </div>
            </div>
          </div>
        </Card>
      )}

      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">What Dojo Can Do</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Powerful capabilities that evolve as you work
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {capabilities.map((capability, idx) => {
            const Icon = capability.icon
            return (
              <Card 
                key={idx}
                className="group relative overflow-hidden border-border bg-card hover:border-accent/50 transition-all duration-300 p-6"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${capability.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className={`w-6 h-6 ${capability.iconColor}`} weight="duotone" />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">
                    {capability.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {capability.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <Card key={idx} className="p-6 border-border bg-card hover:border-accent/30 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.sublabel}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${stat.color}`} weight="duotone" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <Card className="p-8 border-border bg-gradient-to-br from-blue-500/5 to-purple-500/5">
        <h3 className="text-xl font-bold text-foreground mb-4">How It Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <span className="text-sm font-bold text-accent">1</span>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Initial Training</h4>
              <p className="text-sm text-muted-foreground">Upload previous work, describe your workflow style, set guardrails, and specify your influencer category</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <span className="text-sm font-bold text-accent">2</span>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Voice Commands</h4>
              <p className="text-sm text-muted-foreground">Speak naturally to Dojo - it navigates tabs, asks clarifying questions, and executes tasks</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <span className="text-sm font-bold text-accent">3</span>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Continuous Learning</h4>
              <p className="text-sm text-muted-foreground">Dojo observes your choices and personalizes every action to match your preferences</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <span className="text-sm font-bold text-accent">4</span>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Auto or Confirm</h4>
              <p className="text-sm text-muted-foreground">Choose if Dojo should auto-execute tasks or wait for your confirmation on each action</p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-8 border-border bg-gradient-to-br from-emerald-500/5 to-cyan-500/5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-2">Demo Workflow</h3>
            <p className="text-sm text-muted-foreground">See how Dojo navigates the platform for you</p>
          </div>
          <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 gap-1">
            <Compass className="w-3 h-3" weight="fill" />
            Interactive
          </Badge>
        </div>
        
        <div className="space-y-3">
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0 mt-1">
                <Robot className="w-5 h-5 text-purple-400" weight="duotone" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground mb-2">Example Commands:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-start text-xs h-auto py-2"
                    onClick={() => {
                      setCommandInput("Navigate to script tool")
                      setIsVoiceDialogOpen(true)
                    }}
                  >
                    "Navigate to script tool"
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-start text-xs h-auto py-2"
                    onClick={() => {
                      setCommandInput("Show me my clone analytics")
                      setIsVoiceDialogOpen(true)
                    }}
                  >
                    "Show me my clone analytics"
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-start text-xs h-auto py-2"
                    onClick={() => {
                      setCommandInput("Create a video with my avatar")
                      setIsVoiceDialogOpen(true)
                    }}
                  >
                    "Create a video with my avatar"
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-start text-xs h-auto py-2"
                    onClick={() => {
                      setCommandInput("Open brand partnerships")
                      setIsVoiceDialogOpen(true)
                    }}
                  >
                    "Open brand partnerships"
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-xl p-4">
            <div className="flex items-start gap-2">
              <Compass className="w-5 h-5 text-accent shrink-0 mt-0.5" weight="duotone" />
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">Platform Navigation</p>
                <p className="text-xs text-muted-foreground">
                  Dojo understands your intent and automatically switches between tools. Click any example above to try it yourself!
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">AI-Powered Workflow Templates</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Automated workflows that Dojo can execute for you
        </p>
        <WorkflowTemplates onNavigate={onNavigate} />
      </div>

      <Dialog open={isOnboardingOpen} onOpenChange={setIsOnboardingOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {onboardingStep === 'welcome' && 'Welcome to Dojo Training'}
              {onboardingStep === 'upload' && 'Upload Your Work'}
              {onboardingStep === 'workflow' && 'Describe Your Workflow'}
              {onboardingStep === 'guardrails' && 'Set Guardrails'}
              {onboardingStep === 'category' && 'Your Influence Category'}
              {onboardingStep === 'complete' && 'Training Complete!'}
            </DialogTitle>
            <DialogDescription>
              {onboardingStep === 'welcome' && 'Let\'s personalize Dojo to match your creative workflow'}
              {onboardingStep === 'upload' && 'Share examples of your previous work so Dojo can learn your style'}
              {onboardingStep === 'workflow' && 'Tell us how you typically work and get things done'}
              {onboardingStep === 'guardrails' && 'What boundaries should Dojo maintain?'}
              {onboardingStep === 'category' && 'What type of content do you create?'}
              {onboardingStep === 'complete' && 'Dojo is configured and ready to assist you!'}
            </DialogDescription>
          </DialogHeader>

          <div className="py-6">
            <AnimatePresence mode="wait">
              {onboardingStep === 'welcome' && (
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6">
                    <Robot className="w-12 h-12 text-purple-400 mb-3" weight="duotone" />
                    <h3 className="text-lg font-bold text-foreground mb-2">Meet Your AI Assistant</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Dojo learns from your work, understands your voice, and automates your platform. The more you use it, the smarter it becomes.
                    </p>
                    <ul className="space-y-2">
                      {['Navigate tabs automatically', 'Generate and edit content', 'Ask clarifying questions', 'Publish with approval'].map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button onClick={nextStep} className="w-full gap-2">
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </motion.div>
              )}

              {onboardingStep === 'upload' && (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-accent/50 transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-3" weight="duotone" />
                    <p className="text-sm font-semibold text-foreground mb-1">Upload your previous work</p>
                    <p className="text-xs text-muted-foreground">Videos, scripts, or links to your content</p>
                  </div>
                  <div className="flex gap-3">
                    <Button onClick={nextStep} className="flex-1 gap-2">
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {onboardingStep === 'workflow' && (
                <motion.div
                  key="workflow"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="workflow">How do you typically work?</Label>
                    <Textarea
                      id="workflow"
                      placeholder="Example: I start with research, create quick hooks, test with my audience, then produce the best performers..."
                      rows={6}
                      value={workflowDescription}
                      onChange={(e) => setWorkflowDescription(e.target.value)}
                    />
                  </div>
                  <Button onClick={nextStep} className="w-full gap-2" disabled={!workflowDescription.trim()}>
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </motion.div>
              )}

              {onboardingStep === 'guardrails' && (
                <motion.div
                  key="guardrails"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="guardrails">What boundaries should Dojo maintain?</Label>
                    <Textarea
                      id="guardrails"
                      placeholder="Example: Never use clickbait, always fact-check claims, maintain brand voice, avoid controversial topics..."
                      rows={6}
                      value={guardrailsText}
                      onChange={(e) => setGuardrailsText(e.target.value)}
                    />
                  </div>
                  <Button onClick={nextStep} className="w-full gap-2" disabled={!guardrailsText.trim()}>
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </motion.div>
              )}

              {onboardingStep === 'category' && (
                <motion.div
                  key="category"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label>Select your primary category</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {influencerCategories.map((category) => (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`p-4 rounded-lg border-2 text-sm font-medium transition-all ${
                            selectedCategory === category
                              ? 'border-accent bg-accent/10 text-accent'
                              : 'border-border hover:border-accent/50 text-foreground'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>
                  <Button onClick={nextStep} className="w-full gap-2" disabled={!selectedCategory}>
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </motion.div>
              )}

              {onboardingStep === 'complete' && (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6"
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-10 h-10 text-white" weight="fill" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">You're All Set!</h3>
                    <p className="text-muted-foreground">
                      Dojo has learned your preferences and is ready to streamline your workflow.
                    </p>
                  </div>
                  <div className="bg-muted/30 rounded-xl p-4 space-y-2 text-left">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Category:</span>
                      <span className="font-semibold text-foreground">{selectedCategory}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Workflow defined:</span>
                      <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Guardrails set:</span>
                      <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                    </div>
                  </div>
                  <Button onClick={completeOnboarding} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white gap-2">
                    <Rocket className="w-4 h-4" weight="fill" />
                    Launch Dojo
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isVoiceDialogOpen} onOpenChange={setIsVoiceDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Microphone className="w-5 h-5 text-accent" weight="duotone" />
              Voice Agent
            </DialogTitle>
            <DialogDescription>
              Speak your command or type to interact with Dojo
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 flex flex-col gap-4 min-h-0">
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {messages.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No messages yet. Try a command like "Create a new script"
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-xl px-4 py-3 ${
                        message.role === 'user'
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      
                      {message.action && (
                        <div className="mt-3 pt-3 border-t border-border/50">
                          <div className="flex items-center gap-2 mb-2">
                            <Compass className="w-4 h-4" weight="duotone" />
                            <span className="text-xs font-semibold">
                              {message.action.status === 'pending' && 'Action Pending'}
                              {message.action.status === 'executing' && 'Navigating...'}
                              {message.action.status === 'complete' && 'Navigation Complete'}
                            </span>
                          </div>
                          
                          {message.action.status === 'pending' && dojoConfig?.requireConfirmation && (
                            <div className="flex gap-2 mt-2">
                              <Button
                                size="sm"
                                onClick={() => handleConfirmAction(message.id)}
                                className="h-7 text-xs bg-green-500 hover:bg-green-600 text-white"
                              >
                                Confirm
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleCancelAction(message.id)}
                                className="h-7 text-xs"
                              >
                                Cancel
                              </Button>
                            </div>
                          )}
                          
                          {message.action.status === 'executing' && (
                            <div className="flex items-center gap-2 mt-2">
                              <div className="w-1 h-1 rounded-full bg-accent animate-pulse" />
                              <div className="w-1 h-1 rounded-full bg-accent animate-pulse delay-75" />
                              <div className="w-1 h-1 rounded-full bg-accent animate-pulse delay-150" />
                            </div>
                          )}
                          
                          {message.action.status === 'complete' && (
                            <CheckCircle className="w-4 h-4 text-green-500 mt-2" weight="fill" />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex-shrink-0 space-y-4">
              <div className="flex justify-center">
                <button
                  onClick={toggleListening}
                  className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                    isListening
                      ? 'bg-gradient-to-br from-red-500 to-pink-500 shadow-lg shadow-red-500/50 animate-pulse'
                      : 'bg-gradient-to-br from-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/50'
                  }`}
                >
                  {isListening ? (
                    <MicrophoneSlash className="w-8 h-8 text-white" weight="fill" />
                  ) : (
                    <Microphone className="w-8 h-8 text-white" weight="fill" />
                  )}
                </button>
              </div>

              {isListening && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <p className="text-sm text-muted-foreground mb-2">Listening...</p>
                  <div className="flex gap-1 justify-center">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1 bg-accent rounded-full"
                        animate={{
                          height: ['8px', '24px', '8px'],
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              <div className="space-y-2">
                <Label htmlFor="voice-input">Type your command</Label>
                <div className="flex gap-2">
                  <Input
                    id="voice-input"
                    placeholder="Example: Create a new script for my product..."
                    value={commandInput}
                    onChange={(e) => setCommandInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !isProcessing) {
                        handleExecuteCommand()
                      }
                    }}
                    disabled={isProcessing}
                  />
                  <Button 
                    onClick={handleExecuteCommand} 
                    disabled={!commandInput.trim() || isProcessing}
                    className="gap-2 shrink-0"
                  >
                    {isProcessing ? (
                      <>Processing...</>
                    ) : (
                      <>
                        <Play className="w-4 h-4" weight="fill" />
                        Send
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <div className="bg-muted/30 rounded-xl p-4">
                <h4 className="text-sm font-semibold text-foreground mb-2">Try saying:</h4>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  <li>• "Navigate to the script tool and start a new project"</li>
                  <li>• "Show me my clone analytics"</li>
                  <li>• "Open storyboarding for my latest script"</li>
                  <li>• "Take me to brand partnerships"</li>
                  <li>• "Generate a video with my avatar"</li>
                </ul>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
