import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Link, 
  Sparkle, 
  ListDashes, 
  ChartLineUp, 
  Star,
  VideoCamera,
  Package,
  ChartBar,
  CheckCircle,
  UserCircle,
  CaretDown,
  CaretUp
} from '@phosphor-icons/react'
import { processURLtoAd } from '@/lib/urlToAd'
import { URLtoAdJob, AIAvatar, AvatarCustomization } from '@/lib/types'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { AvatarLibraryBrowser } from '@/components/AvatarLibraryBrowser'
import { AvatarRecommendations } from '@/components/AvatarRecommendations'
import { ManualGeneration } from '@/components/ManualGeneration'

const WORKFLOW_TEMPLATES = [
  {
    id: 'product-url',
    title: 'Product URL → Ads',
    description: 'Drop any product URL and get 15 ad creatives across platforms',
    icon: Package,
    color: 'text-blue-500',
    examples: ['amazon.com/product/xyz', 'shopify-store.com/product']
  },
  {
    id: 'competitor',
    title: 'Competitor Analysis → Ads',
    description: 'Analyze competitor URLs and generate positioning ads',
    icon: ChartLineUp,
    color: 'text-purple-500',
    examples: ['competitor-site.com']
  },
  {
    id: 'reviews',
    title: 'Reviews → Testimonials',
    description: 'Scrape product reviews and convert to testimonial videos',
    icon: Star,
    color: 'text-yellow-500',
    examples: ['Amazon reviews', 'Trustpilot', 'G2']
  },
  {
    id: 'landing-page',
    title: 'Landing Page → Multi-Angle Ads',
    description: 'Extract all landing page content and generate ads for every angle',
    icon: ChartBar,
    color: 'text-green-500',
    examples: ['product-landing-page.com']
  }
]

const STATUS_CONFIG = {
  scraping: { label: 'Scraping URL...', progress: 25, color: 'bg-blue-500' },
  analyzing: { label: 'Analyzing for ad potential...', progress: 50, color: 'bg-purple-500' },
  generating: { label: 'Generating ad creatives...', progress: 75, color: 'bg-yellow-500' },
  complete: { label: 'Complete!', progress: 100, color: 'bg-green-500' },
  error: { label: 'Error occurred', progress: 0, color: 'bg-red-500' }
}

export function GenerateTool() {
  const [jobs, setJobs] = useKV<URLtoAdJob[]>('url-to-ad-jobs', [])
  const [activeTab, setActiveTab] = useState('quick-start')
  const [urlInput, setUrlInput] = useState('')
  const [selectedWorkflow, setSelectedWorkflow] = useState<string>('product-url')
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedAvatars, setSelectedAvatars] = useKV<Record<string, { avatar: AIAvatar; customization?: AvatarCustomization }>>('selected-avatars', {})
  const [creativeAvatarAssignments, setCreativeAvatarAssignments] = useKV<Record<string, Record<string, { avatar: AIAvatar; customization?: AvatarCustomization }>>>('creative-avatar-assignments', {})
  const [expandedJobs, setExpandedJobs] = useState<Set<string>>(new Set())

  const handleGenerateAds = async () => {
    if (!urlInput.trim()) {
      toast.error('Please enter a URL')
      return
    }

    setIsProcessing(true)
    const workflowType = selectedWorkflow as URLtoAdJob['jobType']

    try {
      const job = await processURLtoAd(urlInput, workflowType)
      setJobs((current) => [job, ...(current || [])])
      setUrlInput('')
      toast.success(`Generated ${job.adCreatives.length} ad creatives!`)
      setActiveTab('jobs')
      
      setExpandedJobs((current) => new Set([...current, job.id]))
    } catch (error) {
      toast.error('Failed to generate ads. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleSelectAvatar = (avatar: AIAvatar, customization?: AvatarCustomization) => {
    setSelectedAvatars((current) => ({
      ...(current || {}),
      [avatar.id]: { avatar, customization }
    }))
  }

  const handleAssignAvatarToCreative = (jobId: string, creativeId: string, avatar: AIAvatar, customization?: AvatarCustomization) => {
    setCreativeAvatarAssignments((current) => ({
      ...(current || {}),
      [jobId]: {
        ...(current?.[jobId] || {}),
        [creativeId]: { avatar, customization }
      }
    }))
  }

  const toggleJobExpanded = (jobId: string) => {
    setExpandedJobs((current) => {
      const newSet = new Set(current)
      if (newSet.has(jobId)) {
        newSet.delete(jobId)
      } else {
        newSet.add(jobId)
      }
      return newSet
    })
  }

  const safeJobs = jobs || []
  const safeSelectedAvatars = selectedAvatars || {}
  const safeCreativeAvatarAssignments = creativeAvatarAssignments || {}

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Generate</h2>
        <p className="text-muted-foreground text-sm">
          URL-to-Ad: Generate video ads from any product URL in ~10 minutes
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="quick-start">
            <Sparkle className="w-4 h-4 mr-2" weight="fill" />
            Quick Start
          </TabsTrigger>
          <TabsTrigger value="manual">
            <VideoCamera className="w-4 h-4 mr-2" weight="fill" />
            Manual
          </TabsTrigger>
          <TabsTrigger value="jobs">
            <ListDashes className="w-4 h-4 mr-2" />
            Jobs ({safeJobs.length})
          </TabsTrigger>
          <TabsTrigger value="avatars">
            <UserCircle className="w-4 h-4 mr-2" weight="fill" />
            AI Avatars
          </TabsTrigger>
          <TabsTrigger value="workflows">
            <ChartLineUp className="w-4 h-4 mr-2" />
            Workflows
          </TabsTrigger>
        </TabsList>

        <TabsContent value="quick-start" className="mt-6 space-y-6">
          <Card className="border-2 border-dashed border-accent/30 bg-gradient-to-br from-accent/5 to-transparent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Link className="w-5 h-5" />
                URL to Ad Pipeline
              </CardTitle>
              <CardDescription>
                Drop any product URL and instantly generate 15 ready-to-deploy ad creatives
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <Input
                  placeholder="https://amazon.com/product/xyz or any product URL..."
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="flex-1"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !isProcessing) {
                      handleGenerateAds()
                    }
                  }}
                />
                <Button 
                  onClick={handleGenerateAds} 
                  disabled={isProcessing || !urlInput.trim()}
                  className="min-w-[140px]"
                >
                  {isProcessing ? (
                    <>
                      <Sparkle className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkle className="w-4 h-4 mr-2" weight="fill" />
                      Generate Ads
                    </>
                  )}
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {WORKFLOW_TEMPLATES.map((workflow) => (
                  <button
                    key={workflow.id}
                    onClick={() => setSelectedWorkflow(workflow.id)}
                    className={cn(
                      'text-left p-3 rounded-lg border-2 transition-all',
                      selectedWorkflow === workflow.id
                        ? 'border-accent bg-accent/10'
                        : 'border-border hover:border-accent/50'
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <workflow.icon className={cn('w-5 h-5 flex-shrink-0', workflow.color)} weight="fill" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{workflow.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                          {workflow.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p className="text-sm font-medium">What you'll get:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                    15 ad creatives (UGC, testimonial, demo, comparison, review formats)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                    Optimized for TikTok, Meta, YouTube Shorts, Instagram Reels
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                    AI-generated scripts with hooks and CTAs
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" weight="fill" />
                    Avatar-matched videos ready for deployment
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Total Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{safeJobs.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Ads Generated</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  {safeJobs.reduce((sum, job) => sum + job.adCreatives.length, 0)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Success Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  {safeJobs.length > 0 
                    ? Math.round((safeJobs.filter(j => j.status === 'complete').length / safeJobs.length) * 100)
                    : 0}%
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="manual" className="mt-6">
          <ManualGeneration />
        </TabsContent>

        <TabsContent value="jobs" className="mt-6 space-y-4">
          {safeJobs.length === 0 ? (
            <Card className="p-12 text-center border-dashed">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                  <ListDashes className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">No jobs yet</h3>
                  <p className="text-sm text-muted-foreground max-w-md">
                    Start by entering a product URL in the Quick Start tab to generate your first batch of ads
                  </p>
                </div>
              </div>
            </Card>
          ) : (
            safeJobs.map((job) => {
              const statusConfig = STATUS_CONFIG[job.status]
              const isExpanded = expandedJobs.has(job.id)
              const jobAssignments = safeCreativeAvatarAssignments[job.id] || {}
              const assignedCount = Object.keys(jobAssignments).length

              return (
                <Card key={job.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-base truncate">{job.url}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1 flex-wrap">
                          <Badge variant="outline" className="capitalize">
                            {job.jobType.replace('-', ' ')}
                          </Badge>
                          <span>•</span>
                          <span>{new Date(job.createdAt).toLocaleString()}</span>
                          {job.status === 'complete' && assignedCount > 0 && (
                            <>
                              <span>•</span>
                              <Badge variant="secondary" className="flex items-center gap-1">
                                <UserCircle className="w-3 h-3" weight="fill" />
                                {assignedCount}/{job.adCreatives.length} avatars assigned
                              </Badge>
                            </>
                          )}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={job.status === 'complete' ? 'default' : job.status === 'error' ? 'destructive' : 'secondary'}
                          className="capitalize"
                        >
                          {job.status}
                        </Badge>
                        {job.status === 'complete' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleJobExpanded(job.id)}
                          >
                            {isExpanded ? (
                              <CaretUp className="w-5 h-5" />
                            ) : (
                              <CaretDown className="w-5 h-5" />
                            )}
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {job.status !== 'complete' && job.status !== 'error' && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{statusConfig.label}</span>
                          <span className="font-medium">{statusConfig.progress}%</span>
                        </div>
                        <Progress value={statusConfig.progress} className="h-2" />
                      </div>
                    )}

                    {job.status === 'error' && job.error && (
                      <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg">
                        {job.error}
                      </div>
                    )}

                    {job.productData && (
                      <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                        <div>
                          <h4 className="font-semibold text-sm">{job.productData.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {job.productData.description}
                          </p>
                        </div>
                        {job.productData.price && (
                          <Badge variant="secondary">{job.productData.price}</Badge>
                        )}
                      </div>
                    )}

                    {job.adCreatives.length > 0 && !isExpanded && (
                      <div>
                        <p className="text-sm font-medium mb-3">
                          {job.adCreatives.length} Ad Creatives Generated
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          {job.adCreatives.slice(0, 6).map((creative) => (
                            <div
                              key={creative.id}
                              className="border rounded-lg p-3 space-y-2 hover:border-accent transition-colors"
                            >
                              <div className="flex items-center justify-between">
                                <Badge variant="outline" className="text-xs capitalize">
                                  {creative.format}
                                </Badge>
                                <Badge variant="secondary" className="text-xs capitalize">
                                  {creative.platform}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground line-clamp-2">
                                {creative.hook}
                              </p>
                              <p className="text-xs font-medium">{creative.duration}s</p>
                              {jobAssignments[creative.id] && (
                                <div className="flex items-center gap-1 pt-1 border-t">
                                  <img
                                    src={jobAssignments[creative.id].avatar.thumbnail}
                                    alt={jobAssignments[creative.id].avatar.name}
                                    className="w-5 h-5 rounded-full"
                                  />
                                  <span className="text-xs font-medium truncate">
                                    {jobAssignments[creative.id].avatar.name}
                                  </span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        {job.adCreatives.length > 6 && (
                          <p className="text-xs text-muted-foreground mt-2">
                            +{job.adCreatives.length - 6} more creatives
                          </p>
                        )}
                      </div>
                    )}

                    {isExpanded && job.status === 'complete' && (
                      <div className="space-y-4 pt-4 border-t">
                        <AvatarRecommendations
                          job={job}
                          onAssignAvatar={(creativeId, avatar, customization) => {
                            handleAssignAvatarToCreative(job.id, creativeId, avatar, customization)
                          }}
                          assignedAvatars={jobAssignments}
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })
          )}
        </TabsContent>

        <TabsContent value="avatars" className="mt-6 space-y-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold mb-1">AI Avatar Library</h3>
                <p className="text-sm text-muted-foreground">
                  Browse and select from 20+ professional AI avatars to bring your ads to life
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">{Object.keys(safeSelectedAvatars).length}</p>
                <p className="text-xs text-muted-foreground">Selected</p>
              </div>
            </div>

            {Object.keys(safeSelectedAvatars).length > 0 && (
              <Card className="bg-accent/5 border-accent/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Your Selected Avatars</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {Object.values(safeSelectedAvatars).map(({ avatar }) => (
                      <div
                        key={avatar.id}
                        className="flex items-center gap-2 bg-background border rounded-lg p-2 pr-3"
                      >
                        <img
                          src={avatar.thumbnail}
                          alt={avatar.name}
                          className="w-10 h-10 rounded-full bg-muted object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{avatar.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{avatar.style}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setSelectedAvatars((current) => {
                              const updated = { ...(current || {}) }
                              delete updated[avatar.id]
                              return updated
                            })
                            toast.success(`${avatar.name} removed`)
                          }}
                        >
                          ✕
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <AvatarLibraryBrowser 
              onSelectAvatar={handleSelectAvatar}
              selectedAvatarId={Object.keys(safeSelectedAvatars)[0]}
            />
          </div>
        </TabsContent>

        <TabsContent value="workflows" className="mt-6">
          <div className="grid gap-4">
            {WORKFLOW_TEMPLATES.map((workflow) => (
              <Card key={workflow.id} className="hover:border-accent transition-colors">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className={cn('w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0')}>
                      <workflow.icon className={cn('w-6 h-6', workflow.color)} weight="fill" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{workflow.title}</CardTitle>
                      <CardDescription className="mt-1">{workflow.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium mb-2">Example URLs:</p>
                      <div className="flex flex-wrap gap-2">
                        {workflow.examples.map((example, idx) => (
                          <Badge key={idx} variant="secondary" className="font-mono text-xs">
                            {example}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button 
                      onClick={() => {
                        setSelectedWorkflow(workflow.id)
                        setActiveTab('quick-start')
                      }}
                      variant="outline"
                      className="w-full"
                    >
                      Use This Workflow
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
