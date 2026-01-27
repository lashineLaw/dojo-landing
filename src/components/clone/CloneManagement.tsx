import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  Video,
  Sparkle,
  Play,
  Pause,
  Archive,
  Trash,
  CheckCircle,
  Clock
} from '@phosphor-icons/react'
import { Clone } from '@/lib/types'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { generateSamplePlatformInsights, generatePerformanceMetrics } from '@/lib/analyticsGenerator'

interface CloneManagementProps {
  clones: Clone[]
  onUpdateClones: (clones: Clone[] | ((current: Clone[] | undefined) => Clone[])) => void
}

export function CloneManagement({ clones, onUpdateClones }: CloneManagementProps) {
  const [simulateTraining, setSimulateTraining] = useState(false)

  useEffect(() => {
    const trainingClones = clones.filter(c => c.status === 'training')
    if (trainingClones.length > 0 && !simulateTraining) {
      setSimulateTraining(true)
      
      const interval = setInterval(() => {
        onUpdateClones((current) => {
          if (!current) return []
          
          return current.map(clone => {
            if (clone.status === 'training') {
              const newProgress = {
                visualModel: Math.min(100, clone.trainingProgress.visualModel + 2),
                voiceModel: Math.min(100, clone.trainingProgress.voiceModel + 2.5),
                qualityValidation: clone.trainingProgress.visualModel >= 90 && clone.trainingProgress.voiceModel >= 90
                  ? Math.min(100, clone.trainingProgress.qualityValidation + 3)
                  : 0,
                overall: 0
              }
              
              newProgress.overall = Math.round(
                (newProgress.visualModel + newProgress.voiceModel + newProgress.qualityValidation) / 3
              )

              if (newProgress.overall >= 100) {
                toast.success(`${clone.name} training complete! Review your demo video.`)
                return {
                  ...clone,
                  status: 'reviewing' as const,
                  trainingProgress: newProgress,
                  trainingCompletedAt: Date.now(),
                  demoVideoUrl: 'https://example.com/demo.mp4',
                  updatedAt: Date.now()
                }
              }

              return {
                ...clone,
                trainingProgress: newProgress,
                updatedAt: Date.now()
              }
            }
            return clone
          })
        })
      }, 2000)

      return () => clearInterval(interval)
    }
  }, [clones, onUpdateClones, simulateTraining])

  const handleApproveClone = (cloneId: string) => {
    const platformInsights = generateSamplePlatformInsights()
    const performanceMetrics = generatePerformanceMetrics(platformInsights)
    
    onUpdateClones((current) =>
      (current || []).map(clone =>
        clone.id === cloneId
          ? { 
              ...clone, 
              status: 'active' as const, 
              approvedAt: Date.now(), 
              updatedAt: Date.now(),
              analytics: {
                ...clone.analytics,
                platformInsights,
                performanceMetrics,
                totalVideosGenerated: clone.analytics.totalVideosGenerated + Math.floor(Math.random() * 50) + 20,
                totalDuration: clone.analytics.totalDuration + Math.floor(Math.random() * 3000) + 1500
              }
            }
          : clone
      )
    )
    toast.success('Clone approved and activated!')
  }

  const handlePauseClone = (cloneId: string) => {
    onUpdateClones((current) =>
      (current || []).map(clone =>
        clone.id === cloneId
          ? { ...clone, status: 'paused' as const, updatedAt: Date.now() }
          : clone
      )
    )
    toast.success('Clone paused')
  }

  const handleResumeClone = (cloneId: string) => {
    onUpdateClones((current) =>
      (current || []).map(clone =>
        clone.id === cloneId
          ? { ...clone, status: 'active' as const, updatedAt: Date.now() }
          : clone
      )
    )
    toast.success('Clone resumed')
  }

  const handleArchiveClone = (cloneId: string) => {
    onUpdateClones((current) =>
      (current || []).map(clone =>
        clone.id === cloneId
          ? { ...clone, status: 'archived' as const, updatedAt: Date.now() }
          : clone
      )
    )
    toast.success('Clone archived')
  }

  const handleDeleteClone = (cloneId: string) => {
    if (confirm('Are you sure you want to delete this clone? This action cannot be undone.')) {
      onUpdateClones((current) => (current || []).filter(c => c.id !== cloneId))
      toast.success('Clone deleted')
    }
  }

  const getStatusColor = (status: Clone['status']) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-500'
      case 'training': return 'bg-blue-500/20 text-blue-500'
      case 'reviewing': return 'bg-yellow-500/20 text-yellow-500'
      case 'paused': return 'bg-gray-500/20 text-gray-500'
      case 'archived': return 'bg-gray-500/20 text-gray-500'
    }
  }

  return (
    <div className="space-y-4">
      {clones.length === 0 ? (
        <Card className="p-8 text-center border-dashed">
          <Video className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">No clones yet</p>
        </Card>
      ) : (
        clones.map((clone) => (
          <Card key={clone.id} className={cn(
            "transition-all",
            clone.status === 'active' && "border-accent"
          )}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <CardTitle className="text-lg">{clone.name}</CardTitle>
                    <Badge variant="secondary" className={cn("capitalize", getStatusColor(clone.status))}>
                      {clone.status}
                    </Badge>
                    <Badge variant="outline" className="text-xs">v{clone.version}</Badge>
                  </div>
                  {clone.description && (
                    <CardDescription>{clone.description}</CardDescription>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {clone.status === 'reviewing' && (
                    <Button onClick={() => handleApproveClone(clone.id)} size="sm">
                      <CheckCircle className="w-4 h-4 mr-2" weight="fill" />
                      Approve
                    </Button>
                  )}
                  {clone.status === 'active' && (
                    <Button onClick={() => handlePauseClone(clone.id)} size="sm" variant="outline">
                      <Pause className="w-4 h-4 mr-2" />
                      Pause
                    </Button>
                  )}
                  {clone.status === 'paused' && (
                    <Button onClick={() => handleResumeClone(clone.id)} size="sm">
                      <Play className="w-4 h-4 mr-2" weight="fill" />
                      Resume
                    </Button>
                  )}
                  {clone.status !== 'training' && (
                    <>
                      <Button onClick={() => handleArchiveClone(clone.id)} size="sm" variant="outline">
                        <Archive className="w-4 h-4" />
                      </Button>
                      <Button onClick={() => handleDeleteClone(clone.id)} size="sm" variant="outline">
                        <Trash className="w-4 h-4" />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {clone.status === 'training' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkle className="w-4 h-4 text-accent animate-spin" />
                    <span className="font-medium">Training in progress...</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Visual Model</span>
                        <span className="font-medium">{clone.trainingProgress.visualModel}%</span>
                      </div>
                      <Progress value={clone.trainingProgress.visualModel} className="h-2" />
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Voice Model</span>
                        <span className="font-medium">{clone.trainingProgress.voiceModel}%</span>
                      </div>
                      <Progress value={clone.trainingProgress.voiceModel} className="h-2" />
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Quality Validation</span>
                        <span className="font-medium">{clone.trainingProgress.qualityValidation}%</span>
                      </div>
                      <Progress value={clone.trainingProgress.qualityValidation} className="h-2" />
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-3 text-sm">
                    <p className="text-muted-foreground">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Overall Progress: {clone.trainingProgress.overall}%
                    </p>
                  </div>
                </div>
              )}

              {clone.status === 'reviewing' && (
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 space-y-3">
                  <div className="flex items-start gap-2">
                    <Video className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" weight="fill" />
                    <div className="flex-1">
                      <p className="font-medium text-sm mb-1">Demo Video Ready for Review</p>
                      <p className="text-xs text-muted-foreground mb-3">
                        Review the demo video generated by your clone to ensure quality before activation
                      </p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Play className="w-4 h-4 mr-2" weight="fill" />
                          Watch Demo
                        </Button>
                        <Button size="sm" onClick={() => handleApproveClone(clone.id)}>
                          <CheckCircle className="w-4 h-4 mr-2" weight="fill" />
                          Approve & Activate
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                <div>
                  <p className="text-xs text-muted-foreground">Videos Generated</p>
                  <p className="text-2xl font-bold">{clone.analytics.totalVideosGenerated}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Duration</p>
                  <p className="text-2xl font-bold">{Math.floor(clone.analytics.totalDuration / 60)}m</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">License Revenue</p>
                  <p className="text-2xl font-bold">${clone.analytics.licensingRevenue.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Active Contracts</p>
                  <p className="text-2xl font-bold">{clone.analytics.activeContracts}</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                <span>Created {new Date(clone.createdAt).toLocaleDateString()}</span>
                {clone.trainingCompletedAt && (
                  <span>Training completed {new Date(clone.trainingCompletedAt).toLocaleDateString()}</span>
                )}
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  )
}
