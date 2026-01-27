import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  VideoCamera, 
  Image as ImageIcon, 
  Sparkle,
  Check,
  Clock,
  Lightning,
  Star,
  UserCircle
} from '@phosphor-icons/react'
import { GenerationModel, ManualGenerationJob, AIAvatar, AvatarCustomization } from '@/lib/types'
import { VIDEO_MODELS, IMAGE_MODELS } from '@/lib/generationModels'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import { AvatarLibraryBrowser } from '@/components/AvatarLibraryBrowser'

const PROVIDER_COLORS = {
  google: 'text-blue-500',
  openai: 'text-green-500',
  kling: 'text-cyan-500',
  minimax: 'text-orange-500',
  higgsfield: 'text-yellow-500',
  'black-forest': 'text-purple-500'
}

const PROVIDER_ICONS: Record<string, string> = {
  google: '🔵',
  openai: '🟢',
  kling: '🔷',
  minimax: '🟠',
  higgsfield: '🟡',
  'black-forest': '🟣'
}

export function ManualGeneration() {
  const [jobs, setJobs] = useKV<ManualGenerationJob[]>('manual-generation-jobs', [])
  const [selectedModel, setSelectedModel] = useState<GenerationModel | null>(null)
  const [prompt, setPrompt] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState<AIAvatar | null>(null)
  const [avatarCustomization, setAvatarCustomization] = useState<AvatarCustomization | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [showAvatarBrowser, setShowAvatarBrowser] = useState(false)

  const handleGenerate = async () => {
    if (!selectedModel || !prompt.trim()) {
      toast.error('Please select a model and enter a prompt')
      return
    }

    setIsGenerating(true)

    const newJob: ManualGenerationJob = {
      id: `gen-${Date.now()}`,
      prompt: prompt.trim(),
      model: selectedModel,
      avatar: selectedAvatar || undefined,
      avatarCustomization: avatarCustomization || undefined,
      status: 'processing',
      createdAt: Date.now()
    }

    setJobs((current) => [newJob, ...(current || [])])

    setTimeout(() => {
      setJobs((current) => 
        (current || []).map(job => 
          job.id === newJob.id 
            ? { ...job, status: 'complete', completedAt: Date.now(), output: `Generated ${selectedModel.type} for: ${prompt.slice(0, 30)}...` }
            : job
        )
      )
      toast.success(`${selectedModel.type === 'video' ? 'Video' : 'Image'} generated successfully!`)
      setIsGenerating(false)
      setPrompt('')
    }, 3000)
  }

  const handleSelectAvatar = (avatar: AIAvatar, customization?: AvatarCustomization) => {
    setSelectedAvatar(avatar)
    setAvatarCustomization(customization || null)
    setShowAvatarBrowser(false)
    toast.success(`Avatar ${avatar.name} selected`)
  }

  const safeJobs = jobs || []

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold mb-2">Manual Generation</h3>
        <p className="text-sm text-muted-foreground">
          Select a model and create custom video or image content with full control
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="video" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="video">
                <VideoCamera className="w-4 h-4 mr-2" weight="fill" />
                Video Generation ({VIDEO_MODELS.length} models)
              </TabsTrigger>
              <TabsTrigger value="image">
                <ImageIcon className="w-4 h-4 mr-2" weight="fill" />
                Image Generation ({IMAGE_MODELS.length} models)
              </TabsTrigger>
            </TabsList>

            <TabsContent value="video" className="mt-4">
              <ScrollArea className="h-[500px] pr-4">
                <div className="grid gap-3">
                  {VIDEO_MODELS.map((model) => (
                    <ModelCard
                      key={model.id}
                      model={model}
                      isSelected={selectedModel?.id === model.id}
                      onClick={() => setSelectedModel(model)}
                    />
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="image" className="mt-4">
              <ScrollArea className="h-[500px] pr-4">
                <div className="grid gap-3">
                  {IMAGE_MODELS.map((model) => (
                    <ModelCard
                      key={model.id}
                      model={model}
                      isSelected={selectedModel?.id === model.id}
                      onClick={() => setSelectedModel(model)}
                    />
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card className="border-2 border-accent/30">
            <CardHeader>
              <CardTitle className="text-base">Generation Settings</CardTitle>
              <CardDescription>Configure your generation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedModel && (
                <div className="bg-muted/50 rounded-lg p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{PROVIDER_ICONS[selectedModel.provider]}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{selectedModel.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{selectedModel.provider}</p>
                    </div>
                    <Badge variant="secondary" className="capitalize">
                      {selectedModel.type}
                    </Badge>
                  </div>
                </div>
              )}

              {!selectedModel && (
                <div className="bg-muted/30 rounded-lg p-4 text-center">
                  <p className="text-sm text-muted-foreground">Select a model to begin</p>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">Prompt</label>
                <Textarea
                  placeholder="Describe what you want to generate..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px] resize-none"
                  disabled={!selectedModel}
                />
              </div>

              {selectedModel?.type === 'video' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">AI Avatar (Optional)</label>
                    {selectedAvatar && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedAvatar(null)
                          setAvatarCustomization(null)
                        }}
                      >
                        Clear
                      </Button>
                    )}
                  </div>
                  
                  {selectedAvatar ? (
                    <div className="bg-muted/50 rounded-lg p-3 flex items-center gap-3">
                      <img
                        src={selectedAvatar.thumbnail}
                        alt={selectedAvatar.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{selectedAvatar.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{selectedAvatar.style}</p>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setShowAvatarBrowser(true)}
                    >
                      <UserCircle className="w-4 h-4 mr-2" weight="fill" />
                      Select Avatar
                    </Button>
                  )}
                </div>
              )}

              <Button
                className="w-full"
                onClick={handleGenerate}
                disabled={!selectedModel || !prompt.trim() || isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Sparkle className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkle className="w-4 h-4 mr-2" weight="fill" />
                    Generate {selectedModel?.type === 'video' ? 'Video' : 'Image'}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Generation History</CardTitle>
              <CardDescription>{safeJobs.length} generations</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[200px]">
                <div className="space-y-3">
                  {safeJobs.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      No generations yet
                    </p>
                  ) : (
                    safeJobs.map((job) => (
                      <div
                        key={job.id}
                        className="border rounded-lg p-3 space-y-2 hover:border-accent transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={job.status === 'complete' ? 'default' : job.status === 'error' ? 'destructive' : 'secondary'}
                            className="capitalize"
                          >
                            {job.status}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(job.createdAt).toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {job.prompt}
                        </p>
                        <div className="flex items-center gap-2 text-xs">
                          <span>{PROVIDER_ICONS[job.model.provider]}</span>
                          <span className="font-medium">{job.model.name}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>

      {showAvatarBrowser && (
        <div className="fixed inset-0 bg-background/95 z-50 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Select AI Avatar</h3>
              <Button variant="ghost" onClick={() => setShowAvatarBrowser(false)}>
                Close
              </Button>
            </div>
            <AvatarLibraryBrowser
              onSelectAvatar={handleSelectAvatar}
              selectedAvatarId={selectedAvatar?.id}
            />
          </div>
        </div>
      )}
    </div>
  )
}

interface ModelCardProps {
  model: GenerationModel
  isSelected: boolean
  onClick: () => void
}

function ModelCard({ model, isSelected, onClick }: ModelCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'text-left p-4 rounded-lg border-2 transition-all hover:border-accent/70',
        isSelected 
          ? 'border-accent bg-accent/10' 
          : 'border-border'
      )}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="text-xl flex-shrink-0">{PROVIDER_ICONS[model.provider]}</span>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm truncate">{model.name}</h4>
              <p className="text-xs text-muted-foreground capitalize">{model.provider}</p>
            </div>
          </div>
          {isSelected && (
            <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
              <Check className="w-3 h-3 text-accent-foreground" weight="bold" />
            </div>
          )}
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2">
          {model.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline" className="text-xs flex items-center gap-1">
            <Star className="w-3 h-3" weight="fill" />
            {model.qualityTier}
          </Badge>
          <Badge variant="outline" className="text-xs flex items-center gap-1">
            <Lightning className="w-3 h-3" weight="fill" />
            {model.speedTier}
          </Badge>
          {model.durationRange && (
            <Badge variant="secondary" className="text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" weight="fill" />
              {model.durationRange}
            </Badge>
          )}
        </div>

        {model.specialCapabilities && model.specialCapabilities.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {model.specialCapabilities.slice(0, 3).map((cap, idx) => (
              <span key={idx} className="text-xs bg-muted px-2 py-0.5 rounded">
                {cap}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  )
}
