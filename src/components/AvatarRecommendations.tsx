import { useState, useEffect } from 'react'
import { AvatarRecommendation, URLtoAdJob, AdCreative, AIAvatar, AvatarCustomization } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Sparkle, 
  TrendUp, 
  UserCircle, 
  Check,
  Star,
  ChartBar,
  Lightning
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { recommendAvatarsForProduct } from '@/lib/avatarLibrary'
import { toast } from 'sonner'

interface AvatarRecommendationsProps {
  job: URLtoAdJob
  onAssignAvatar: (creativeId: string, avatar: AIAvatar, customization?: AvatarCustomization) => void
  assignedAvatars: Record<string, { avatar: AIAvatar; customization?: AvatarCustomization }>
}

export function AvatarRecommendations({ job, onAssignAvatar, assignedAvatars }: AvatarRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<AvatarRecommendation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCreative, setSelectedCreative] = useState<AdCreative | null>(null)
  const [creativeRecommendations, setCreativeRecommendations] = useState<Record<string, AvatarRecommendation[]>>({})

  useEffect(() => {
    if (job.productData && job.status === 'complete') {
      loadRecommendations()
    }
  }, [job.id])

  const loadRecommendations = async () => {
    if (!job.productData) return

    setIsLoading(true)
    try {
      const generalRecs = await recommendAvatarsForProduct(
        job.productData,
        'general',
        'all',
        5
      )
      setRecommendations(generalRecs)

      const creativeRecs: Record<string, AvatarRecommendation[]> = {}
      for (const creative of job.adCreatives.slice(0, 3)) {
        const recs = await recommendAvatarsForProduct(
          job.productData,
          creative.format,
          creative.platform,
          3
        )
        creativeRecs[creative.id] = recs
      }
      setCreativeRecommendations(creativeRecs)
    } catch (error) {
      toast.error('Failed to load recommendations')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAssignToAll = (avatar: AIAvatar) => {
    job.adCreatives.forEach(creative => {
      onAssignAvatar(creative.id, avatar)
    })
    toast.success(`${avatar.name} assigned to all ${job.adCreatives.length} ads`)
  }

  const handleAssignToCreative = (creative: AdCreative, avatar: AIAvatar) => {
    onAssignAvatar(creative.id, avatar)
    toast.success(`${avatar.name} assigned to ${creative.format} ad`)
  }

  if (job.status !== 'complete' || !job.productData) {
    return (
      <Card className="p-8 text-center border-dashed">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
            <UserCircle className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground">
            Recommendations will appear once ad generation is complete
          </p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">
            <Sparkle className="w-5 h-5 text-accent" weight="fill" />
            Smart Avatar Recommendations
          </h3>
          <p className="text-sm text-muted-foreground">
            AI-matched avatars based on product type, target audience, and ad format
          </p>
        </div>
        {!isLoading && (
          <Badge variant="secondary" className="flex items-center gap-1">
            <Lightning className="w-3 h-3" weight="fill" />
            {recommendations.length} matches
          </Badge>
        )}
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center gap-3">
              <Sparkle className="w-5 h-5 text-accent animate-spin" />
              <div className="flex-1">
                <p className="text-sm font-medium">Analyzing product and generating recommendations...</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Matching avatars to {job.productData.targetAudience}
                </p>
              </div>
            </div>
            <Progress value={66} className="h-2" />
          </CardContent>
        </Card>
      ) : (
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overview">
              <TrendUp className="w-4 h-4 mr-2" />
              Top Matches
            </TabsTrigger>
            <TabsTrigger value="per-creative">
              <ChartBar className="w-4 h-4 mr-2" />
              Per Creative
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-4">
            <Card className="bg-accent/5 border-accent/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Product Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-muted-foreground">Product:</span>
                    <p className="font-medium truncate">{job.productData.title}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Target Audience:</span>
                    <p className="font-medium">{job.productData.targetAudience}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3">
              {recommendations.map((rec, index) => (
                <Card
                  key={rec.avatar.id}
                  className={cn(
                    "transition-all hover:border-accent",
                    index === 0 && "border-accent border-2"
                  )}
                >
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="relative flex-shrink-0">
                        <img
                          src={rec.avatar.thumbnail}
                          alt={rec.avatar.name}
                          className="w-20 h-20 rounded-full bg-muted object-cover"
                        />
                        {index === 0 && (
                          <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-accent flex items-center justify-center">
                            <Star className="w-4 h-4 text-accent-foreground" weight="fill" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold">{rec.avatar.name}</h4>
                              <Badge variant="secondary" className="text-xs">
                                {rec.score}% match
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {rec.avatar.gender}, {rec.avatar.ageRange} • {rec.avatar.ethnicity}
                            </p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              <Badge variant="outline" className="text-xs capitalize">
                                {rec.avatar.style}
                              </Badge>
                              <Badge variant="outline" className="text-xs capitalize">
                                {rec.avatar.tone}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleAssignToAll(rec.avatar)}
                              className="min-w-[140px]"
                            >
                              <Check className="w-4 h-4 mr-2" weight="bold" />
                              Assign to All
                            </Button>
                            <p className="text-xs text-center text-muted-foreground">
                              {job.adCreatives.length} ads
                            </p>
                          </div>
                        </div>

                        <div className="bg-muted/50 rounded-lg p-3 space-y-2">
                          <p className="text-sm">
                            <span className="font-medium">Why this matches:</span> {rec.reason}
                          </p>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">Product</span>
                                <span className="font-medium">{rec.matchFactors.productType}/25</span>
                              </div>
                              <Progress value={(rec.matchFactors.productType / 25) * 100} className="h-1" />
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">Audience</span>
                                <span className="font-medium">{rec.matchFactors.targetAudience}/25</span>
                              </div>
                              <Progress value={(rec.matchFactors.targetAudience / 25) * 100} className="h-1" />
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">Format</span>
                                <span className="font-medium">{rec.matchFactors.adFormat}/25</span>
                              </div>
                              <Progress value={(rec.matchFactors.adFormat / 25) * 100} className="h-1" />
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">Platform</span>
                                <span className="font-medium">{rec.matchFactors.platform}/25</span>
                              </div>
                              <Progress value={(rec.matchFactors.platform / 25) * 100} className="h-1" />
                            </div>
                          </div>
                        </div>

                        <div className="text-xs text-muted-foreground">
                          <span className="font-medium">Best for:</span> {rec.avatar.bestFor.join(', ')}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="per-creative" className="mt-4 space-y-4">
            <p className="text-sm text-muted-foreground">
              Tailored avatar recommendations for each ad creative based on format and platform
            </p>

            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-4">
                {job.adCreatives.slice(0, 6).map((creative) => (
                  <Card key={creative.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base flex items-center gap-2">
                            {creative.hook}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs capitalize">
                              {creative.format}
                            </Badge>
                            <Badge variant="secondary" className="text-xs capitalize">
                              {creative.platform}
                            </Badge>
                            <span>•</span>
                            <span>{creative.duration}s</span>
                          </CardDescription>
                        </div>
                        {assignedAvatars[creative.id] && (
                          <Badge variant="default" className="flex items-center gap-1">
                            <Check className="w-3 h-3" weight="bold" />
                            Assigned
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      {creativeRecommendations[creative.id] ? (
                        <div className="space-y-2">
                          {creativeRecommendations[creative.id].map((rec, idx) => (
                            <div
                              key={rec.avatar.id}
                              className={cn(
                                "flex items-center gap-3 p-3 rounded-lg border transition-all",
                                assignedAvatars[creative.id]?.avatar.id === rec.avatar.id
                                  ? "border-accent bg-accent/5"
                                  : "hover:border-accent/50"
                              )}
                            >
                              <img
                                src={rec.avatar.thumbnail}
                                alt={rec.avatar.name}
                                className="w-12 h-12 rounded-full bg-muted object-cover"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className="font-medium text-sm">{rec.avatar.name}</p>
                                  <Badge variant="secondary" className="text-xs">
                                    {rec.score}%
                                  </Badge>
                                  {idx === 0 && (
                                    <Badge variant="outline" className="text-xs">
                                      Best match
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  {rec.reason}
                                </p>
                              </div>
                              <Button
                                size="sm"
                                variant={assignedAvatars[creative.id]?.avatar.id === rec.avatar.id ? "default" : "outline"}
                                onClick={() => handleAssignToCreative(creative, rec.avatar)}
                              >
                                {assignedAvatars[creative.id]?.avatar.id === rec.avatar.id ? (
                                  <>
                                    <Check className="w-3 h-3 mr-1" weight="bold" />
                                    Assigned
                                  </>
                                ) : (
                                  'Select'
                                )}
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Sparkle className="w-4 h-4 animate-spin" />
                          Loading recommendations...
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
