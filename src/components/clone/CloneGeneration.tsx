import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { 
  FileText,
  Sparkle,
  ListDashes,
  VideoCamera,
  Play,
  Download
} from '@phosphor-icons/react'
import { Clone, CloneGenerationJob } from '@/lib/types'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface CloneGenerationProps {
  clones: Clone[]
  onSelectClone?: (clone: Clone | null) => void
}

const GENERATION_TEMPLATES = [
  { id: 'intro', name: 'Video Introduction', description: 'Introduce yourself or your product' },
  { id: 'tutorial', name: 'Tutorial/How-To', description: 'Teach something step by step' },
  { id: 'testimonial', name: 'Testimonial', description: 'Share a review or recommendation' },
  { id: 'announcement', name: 'Announcement', description: 'Announce news or updates' },
  { id: 'explainer', name: 'Explainer', description: 'Explain a concept or feature' }
]

export function CloneGeneration({ clones, onSelectClone }: CloneGenerationProps) {
  const [jobs, setJobs] = useKV<CloneGenerationJob[]>('clone-generation-jobs', [])
  const [selectedCloneId, setSelectedCloneId] = useState<string>('')
  const [generationType, setGenerationType] = useState<'script' | 'prompt' | 'template' | 'batch'>('script')
  const [script, setScript] = useState('')
  const [prompt, setPrompt] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const safeJobs = jobs || []
  const selectedClone = clones.find(c => c.id === selectedCloneId)

  const handleGenerate = async () => {
    if (!selectedClone) {
      toast.error('Please select a clone')
      return
    }

    if (generationType === 'script' && !script.trim()) {
      toast.error('Please enter a script')
      return
    }

    if (generationType === 'prompt' && !prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    if (generationType === 'template' && !selectedTemplate) {
      toast.error('Please select a template')
      return
    }

    setIsGenerating(true)

    const newJob: CloneGenerationJob = {
      id: `job-${Date.now()}`,
      cloneId: selectedClone.id,
      generationType,
      script: generationType === 'script' ? script : undefined,
      prompt: generationType === 'prompt' ? prompt : undefined,
      templateId: generationType === 'template' ? selectedTemplate : undefined,
      status: 'processing',
      createdAt: Date.now()
    }

    setJobs((current) => [newJob, ...(current || [])])

    setTimeout(() => {
      setJobs((current) =>
        (current || []).map(job =>
          job.id === newJob.id
            ? {
                ...job,
                status: 'complete' as const,
                completedAt: Date.now(),
                videoUrls: [`https://example.com/video-${Date.now()}.mp4`]
              }
            : job
        )
      )
      toast.success('Video generated successfully!')
      setIsGenerating(false)
      setScript('')
      setPrompt('')
    }, 3000)
  }

  if (clones.length === 0) {
    return (
      <Card className="p-8 text-center border-dashed">
        <VideoCamera className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">
          You need an active clone to generate videos
        </p>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card className="border-2 border-accent/30">
          <CardHeader>
            <CardTitle>Generate Video with Your Clone</CardTitle>
            <CardDescription>Create content using your AI clone</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Select Clone</Label>
              <Select value={selectedCloneId} onValueChange={setSelectedCloneId}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a clone..." />
                </SelectTrigger>
                <SelectContent>
                  {clones.map((clone) => (
                    <SelectItem key={clone.id} value={clone.id}>
                      {clone.name} <Badge variant="secondary" className="ml-2 capitalize">{clone.status}</Badge>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Tabs value={generationType} onValueChange={(v) => setGenerationType(v as any)}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="script">
                  <FileText className="w-4 h-4 mr-2" />
                  Script
                </TabsTrigger>
                <TabsTrigger value="prompt">
                  <Sparkle className="w-4 h-4 mr-2" weight="fill" />
                  Prompt
                </TabsTrigger>
                <TabsTrigger value="template">
                  <ListDashes className="w-4 h-4 mr-2" />
                  Template
                </TabsTrigger>
              </TabsList>

              <TabsContent value="script" className="space-y-3 mt-4">
                <p className="text-sm text-muted-foreground">
                  Paste your script and your clone will read it
                </p>
                <Textarea
                  placeholder="Enter your script here..."
                  value={script}
                  onChange={(e) => setScript(e.target.value)}
                  rows={10}
                  className="resize-none"
                />
              </TabsContent>

              <TabsContent value="prompt" className="space-y-3 mt-4">
                <p className="text-sm text-muted-foreground">
                  Describe what you want and AI will write the script
                </p>
                <Textarea
                  placeholder="E.g., Create a 60-second video explaining why our product is the best..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={10}
                  className="resize-none"
                />
              </TabsContent>

              <TabsContent value="template" className="space-y-3 mt-4">
                <p className="text-sm text-muted-foreground">
                  Use pre-built templates for common content types
                </p>
                <div className="grid gap-2">
                  {GENERATION_TEMPLATES.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={cn(
                        'text-left p-3 rounded-lg border-2 transition-all',
                        selectedTemplate === template.id
                          ? 'border-accent bg-accent/10'
                          : 'border-border hover:border-accent/50'
                      )}
                    >
                      <p className="font-medium text-sm">{template.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{template.description}</p>
                    </button>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            <Button
              onClick={handleGenerate}
              disabled={!selectedClone || isGenerating}
              className="w-full"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <Sparkle className="w-5 h-5 mr-2 animate-spin" />
                  Generating Video...
                </>
              ) : (
                <>
                  <VideoCamera className="w-5 h-5 mr-2" weight="fill" />
                  Generate Video
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        {selectedClone && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Selected Clone</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <VideoCamera className="w-6 h-6 text-accent" weight="fill" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{selectedClone.name}</p>
                  <Badge variant="secondary" className="capitalize mt-1">
                    {selectedClone.status}
                  </Badge>
                </div>
              </div>
              <div className="pt-3 border-t space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Videos Generated</span>
                  <span className="font-medium">{selectedClone.analytics.totalVideosGenerated}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Version</span>
                  <span className="font-medium">v{selectedClone.version}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Generations</CardTitle>
            <CardDescription>{safeJobs.length} total</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {safeJobs.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No generations yet
                </p>
              ) : (
                safeJobs.slice(0, 5).map((job) => {
                  const clone = clones.find(c => c.id === job.cloneId)
                  
                  return (
                    <div key={job.id} className="border rounded-lg p-3 space-y-2">
                      <div className="flex items-center justify-between">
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
                      <p className="text-sm font-medium">{clone?.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {job.generationType} generation
                      </p>
                      {job.status === 'complete' && job.videoUrls && (
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" variant="outline" className="flex-1">
                            <Play className="w-3 h-3 mr-1" weight="fill" />
                            Preview
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            <Download className="w-3 h-3 mr-1" />
                            Download
                          </Button>
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
