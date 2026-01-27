import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { 
  Lightning,
  MagnifyingGlass,
  Brain,
  Waveform,
  Target,
  ChatCircle,
  ChartLine,
  FileText,
  Sparkle,
  Play,
  CheckCircle,
  Circle,
  ArrowRight
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { ToolName } from '@/lib/types'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface WorkflowTemplate {
  id: string
  name: string
  description: string
  icon: React.ComponentType<any>
  color: string
  steps: WorkflowStep[]
  estimatedTime: string
  category: 'content' | 'research' | 'optimization' | 'publishing'
}

interface WorkflowStep {
  id: string
  name: string
  description: string
  action: {
    type: 'navigate' | 'generate' | 'analyze' | 'wait'
    target?: ToolName
    prompt?: string
  }
}

interface WorkflowTemplatesProps {
  onNavigate?: (tool: ToolName) => void
  compact?: boolean
}

const workflowTemplates: WorkflowTemplate[] = [
  {
    id: 'review-scraper',
    name: 'Review Scraper',
    description: 'Extract authentic talking points from reviews across platforms',
    icon: MagnifyingGlass,
    color: 'from-blue-500 to-cyan-500',
    category: 'research',
    estimatedTime: '2-3 min',
    steps: [
      {
        id: 'step-1',
        name: 'Navigate to Research',
        description: 'Open research tool',
        action: { type: 'navigate', target: 'research' }
      },
      {
        id: 'step-2',
        name: 'Scrape Reviews',
        description: 'Collect reviews from Reddit, Amazon, YesStyle',
        action: { type: 'generate', prompt: 'Scrape product reviews' }
      },
      {
        id: 'step-3',
        name: 'Extract Talking Points',
        description: 'AI analyzes and extracts authentic hooks',
        action: { type: 'analyze' }
      },
      {
        id: 'step-4',
        name: 'Save to Library',
        description: 'Store findings for script generation',
        action: { type: 'wait' }
      }
    ]
  },
  {
    id: 'script-generator',
    name: 'Persona Script Generator',
    description: 'Generate scripts using your voice and real review data',
    icon: FileText,
    color: 'from-purple-500 to-pink-500',
    category: 'content',
    estimatedTime: '1-2 min',
    steps: [
      {
        id: 'step-1',
        name: 'Load Persona',
        description: 'Access your trained voice profile',
        action: { type: 'wait' }
      },
      {
        id: 'step-2',
        name: 'Fetch Reviews',
        description: 'Pull authentic review data',
        action: { type: 'wait' }
      },
      {
        id: 'step-3',
        name: 'Navigate to Script',
        description: 'Open script creation tool',
        action: { type: 'navigate', target: 'script' }
      },
      {
        id: 'step-4',
        name: 'Generate Script',
        description: 'AI writes script in your voice',
        action: { type: 'generate', prompt: 'Generate UGC script' }
      }
    ]
  },
  {
    id: 'hook-rotation',
    name: 'Hook Rotation Engine',
    description: 'Generate 20+ unique hooks categorized by vibe',
    icon: Sparkle,
    color: 'from-emerald-500 to-teal-500',
    category: 'content',
    estimatedTime: '1 min',
    steps: [
      {
        id: 'step-1',
        name: 'Analyze Content',
        description: 'Review your content topic',
        action: { type: 'wait' }
      },
      {
        id: 'step-2',
        name: 'Generate Hooks',
        description: 'Create 20+ variations by vibe',
        action: { type: 'generate', prompt: 'Generate hook variations' }
      },
      {
        id: 'step-3',
        name: 'Categorize',
        description: 'Sort by emotional tone',
        action: { type: 'analyze' }
      },
      {
        id: 'step-4',
        name: 'Save for Live',
        description: 'Ready for marathon sessions',
        action: { type: 'wait' }
      }
    ]
  },
  {
    id: 'tiktok-filter',
    name: 'TikTok-Safe Language Filter',
    description: 'Auto-convert banned words to platform-legal alternatives',
    icon: Waveform,
    color: 'from-orange-500 to-red-500',
    category: 'optimization',
    estimatedTime: '30 sec',
    steps: [
      {
        id: 'step-1',
        name: 'Scan Script',
        description: 'Check for flagged terms',
        action: { type: 'analyze' }
      },
      {
        id: 'step-2',
        name: 'Replace Terms',
        description: 'Auto-swap with safe alternatives',
        action: { type: 'generate', prompt: 'Filter content' }
      },
      {
        id: 'step-3',
        name: 'Verify Safety',
        description: 'Final compliance check',
        action: { type: 'analyze' }
      },
      {
        id: 'step-4',
        name: 'Update Script',
        description: 'Save filtered version',
        action: { type: 'wait' }
      }
    ]
  },
  {
    id: 'live-copilot',
    name: 'Live Selling Copilot',
    description: 'Real-time review lookup and objection handling',
    icon: ChatCircle,
    color: 'from-pink-500 to-rose-500',
    category: 'publishing',
    estimatedTime: 'Real-time',
    steps: [
      {
        id: 'step-1',
        name: 'Monitor Stream',
        description: 'Listen to viewer questions',
        action: { type: 'wait' }
      },
      {
        id: 'step-2',
        name: 'Lookup Reviews',
        description: 'Find relevant data points',
        action: { type: 'analyze' }
      },
      {
        id: 'step-3',
        name: 'Generate Response',
        description: 'Create objection handling script',
        action: { type: 'generate', prompt: 'Respond to objection' }
      },
      {
        id: 'step-4',
        name: 'Cite Source',
        description: 'Provide backup evidence',
        action: { type: 'wait' }
      }
    ]
  },
  {
    id: 'performance-learning',
    name: 'Performance Learning',
    description: 'Track winning patterns and feed back into scripts',
    icon: ChartLine,
    color: 'from-violet-500 to-purple-500',
    category: 'optimization',
    estimatedTime: 'Continuous',
    steps: [
      {
        id: 'step-1',
        name: 'Navigate to Analytics',
        description: 'Open attribution tool',
        action: { type: 'navigate', target: 'attribution' }
      },
      {
        id: 'step-2',
        name: 'Analyze Performance',
        description: 'Identify top performers',
        action: { type: 'analyze' }
      },
      {
        id: 'step-3',
        name: 'Extract Patterns',
        description: 'Find common success factors',
        action: { type: 'generate', prompt: 'Analyze patterns' }
      },
      {
        id: 'step-4',
        name: 'Update Persona',
        description: 'Feed learnings back to AI',
        action: { type: 'wait' }
      }
    ]
  },
  {
    id: 'take-analyzer',
    name: 'Take Analyzer',
    description: 'Learn from rejected takes to improve editing decisions',
    icon: Brain,
    color: 'from-cyan-500 to-blue-500',
    category: 'optimization',
    estimatedTime: '1-2 min',
    steps: [
      {
        id: 'step-1',
        name: 'Review Takes',
        description: 'Analyze rejected footage',
        action: { type: 'analyze' }
      },
      {
        id: 'step-2',
        name: 'Identify Issues',
        description: 'Understand rejection reasons',
        action: { type: 'generate', prompt: 'Analyze take quality' }
      },
      {
        id: 'step-3',
        name: 'Learn Preferences',
        description: 'Update editing guidelines',
        action: { type: 'wait' }
      },
      {
        id: 'step-4',
        name: 'Apply to Future',
        description: 'Improve next suggestions',
        action: { type: 'wait' }
      }
    ]
  },
  {
    id: 'full-pipeline',
    name: 'Complete Content Pipeline',
    description: 'Research → Script → Generate → Publish (fully automated)',
    icon: Target,
    color: 'from-indigo-500 to-purple-500',
    category: 'content',
    estimatedTime: '5-7 min',
    steps: [
      {
        id: 'step-1',
        name: 'Research Phase',
        description: 'Scrape reviews and extract hooks',
        action: { type: 'navigate', target: 'research' }
      },
      {
        id: 'step-2',
        name: 'Script Phase',
        description: 'Generate script in your voice',
        action: { type: 'navigate', target: 'script' }
      },
      {
        id: 'step-3',
        name: 'Generation Phase',
        description: 'Create video with your clone',
        action: { type: 'navigate', target: 'generate' }
      },
      {
        id: 'step-4',
        name: 'Review & Publish',
        description: 'Final check and go live',
        action: { type: 'wait' }
      }
    ]
  }
]

export function WorkflowTemplates({ onNavigate, compact = false }: WorkflowTemplatesProps) {
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowTemplate | null>(null)
  const [isExecuting, setIsExecuting] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<string[]>([])
  const [filter, setFilter] = useState<'all' | 'content' | 'research' | 'optimization' | 'publishing'>('all')

  const filteredWorkflows = filter === 'all' 
    ? workflowTemplates 
    : workflowTemplates.filter(w => w.category === filter)

  const executeWorkflow = async (workflow: WorkflowTemplate) => {
    setSelectedWorkflow(workflow)
    setIsExecuting(true)
    setCurrentStep(0)
    setCompletedSteps([])

    for (let i = 0; i < workflow.steps.length; i++) {
      setCurrentStep(i)
      const step = workflow.steps[i]
      
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      if (step.action.type === 'navigate' && step.action.target && onNavigate) {
        onNavigate(step.action.target)
        toast.success(`Navigated to ${step.action.target}`)
      } else if (step.action.type === 'generate') {
        toast.success(step.name)
      } else if (step.action.type === 'analyze') {
        toast.success(step.name)
      }
      
      setCompletedSteps(prev => [...prev, step.id])
    }

    await new Promise(resolve => setTimeout(resolve, 500))
    setIsExecuting(false)
    toast.success(`Workflow "${workflow.name}" completed!`)
  }

  const closeWorkflow = () => {
    setSelectedWorkflow(null)
    setIsExecuting(false)
    setCurrentStep(0)
    setCompletedSteps([])
  }

  if (compact) {
    return (
      <>
        <ScrollArea className="h-full">
          <div className="p-4 space-y-3">
            {workflowTemplates.map((workflow) => {
              const Icon = workflow.icon
              return (
                <Card
                  key={workflow.id}
                  className="p-3 border-border hover:border-accent/50 cursor-pointer transition-all group"
                  onClick={() => setSelectedWorkflow(workflow)}
                >
                  <div className="flex items-start gap-2">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-gradient-to-br",
                      workflow.color
                    )}>
                      <Icon className="w-4 h-4 text-white" weight="duotone" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-foreground mb-0.5 truncate">
                        {workflow.name}
                      </h4>
                      <p className="text-[10px] text-muted-foreground line-clamp-2">
                        {workflow.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-[9px] h-4 px-1">
                          {workflow.estimatedTime}
                        </Badge>
                        <Badge variant="outline" className="text-[9px] h-4 px-1">
                          {workflow.steps.length} steps
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </ScrollArea>

        <Dialog open={!!selectedWorkflow} onOpenChange={(open) => !open && closeWorkflow()}>
          <DialogContent className="max-w-lg">
            {selectedWorkflow && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    {(() => {
                      const Icon = selectedWorkflow.icon
                      return <Icon className="w-5 h-5 text-accent" weight="duotone" />
                    })()}
                    {selectedWorkflow.name}
                  </DialogTitle>
                  <DialogDescription>
                    {selectedWorkflow.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  {isExecuting && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold text-foreground">
                          {completedSteps.length} / {selectedWorkflow.steps.length}
                        </span>
                      </div>
                      <Progress value={(completedSteps.length / selectedWorkflow.steps.length) * 100} />
                    </div>
                  )}

                  <div className="space-y-2">
                    {selectedWorkflow.steps.map((step, idx) => {
                      const isCompleted = completedSteps.includes(step.id)
                      const isCurrent = currentStep === idx && isExecuting
                      
                      return (
                        <div
                          key={step.id}
                          className={cn(
                            "flex items-start gap-3 p-3 rounded-lg border transition-all",
                            isCompleted && "bg-green-500/5 border-green-500/30",
                            isCurrent && "bg-accent/5 border-accent/50",
                            !isCompleted && !isCurrent && "bg-muted/30 border-border"
                          )}
                        >
                          <div className="mt-0.5">
                            {isCompleted ? (
                              <CheckCircle className="w-5 h-5 text-green-500" weight="fill" />
                            ) : isCurrent ? (
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                              >
                                <Circle className="w-5 h-5 text-accent" weight="bold" />
                              </motion.div>
                            ) : (
                              <Circle className="w-5 h-5 text-muted-foreground" weight="regular" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-foreground mb-1">{step.name}</p>
                            <p className="text-xs text-muted-foreground">{step.description}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {!isExecuting && (
                    <Button
                      onClick={() => executeWorkflow(selectedWorkflow)}
                      className="w-full gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                    >
                      <Play className="w-4 h-4" weight="fill" />
                      Execute Workflow
                    </Button>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 flex-wrap">
        {(['all', 'content', 'research', 'optimization', 'publishing'] as const).map((category) => (
          <Button
            key={category}
            variant={filter === category ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(category)}
            className="capitalize"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredWorkflows.map((workflow) => {
          const Icon = workflow.icon
          return (
            <Card
              key={workflow.id}
              className="p-6 border-border hover:border-accent/50 cursor-pointer transition-all group"
              onClick={() => setSelectedWorkflow(workflow)}
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br",
                workflow.color
              )}>
                <Icon className="w-6 h-6 text-white" weight="duotone" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">
                {workflow.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {workflow.description}
              </p>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  <Lightning className="w-3 h-3 mr-1" weight="fill" />
                  {workflow.estimatedTime}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {workflow.steps.length} steps
                </Badge>
              </div>
            </Card>
          )
        })}
      </div>

      <Dialog open={!!selectedWorkflow} onOpenChange={(open) => !open && closeWorkflow()}>
        <DialogContent className="max-w-2xl">
          {selectedWorkflow && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {(() => {
                    const Icon = selectedWorkflow.icon
                    return <Icon className="w-5 h-5 text-accent" weight="duotone" />
                  })()}
                  {selectedWorkflow.name}
                </DialogTitle>
                <DialogDescription>
                  {selectedWorkflow.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {isExecuting && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold text-foreground">
                        {completedSteps.length} / {selectedWorkflow.steps.length}
                      </span>
                    </div>
                    <Progress value={(completedSteps.length / selectedWorkflow.steps.length) * 100} />
                  </div>
                )}

                <div className="space-y-3">
                  {selectedWorkflow.steps.map((step, idx) => {
                    const isCompleted = completedSteps.includes(step.id)
                    const isCurrent = currentStep === idx && isExecuting
                    
                    return (
                      <div
                        key={step.id}
                        className={cn(
                          "flex items-start gap-3 p-4 rounded-lg border transition-all",
                          isCompleted && "bg-green-500/5 border-green-500/30",
                          isCurrent && "bg-accent/5 border-accent/50",
                          !isCompleted && !isCurrent && "bg-muted/30 border-border"
                        )}
                      >
                        <div className="mt-0.5">
                          {isCompleted ? (
                            <CheckCircle className="w-5 h-5 text-green-500" weight="fill" />
                          ) : isCurrent ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            >
                              <Circle className="w-5 h-5 text-accent" weight="bold" />
                            </motion.div>
                          ) : (
                            <Circle className="w-5 h-5 text-muted-foreground" weight="regular" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-foreground mb-1">{step.name}</p>
                          <p className="text-xs text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {!isExecuting && (
                  <Button
                    onClick={() => executeWorkflow(selectedWorkflow)}
                    className="w-full gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                  >
                    <Play className="w-4 h-4" weight="fill" />
                    Execute Workflow
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
