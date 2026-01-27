import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  TiktokLogo,
  InstagramLogo,
  YoutubeLogo,
  FacebookLogo,
  TwitterLogo,
  Eye,
  Heart,
  VideoCamera,
  Clock,
  ChartLineUp
} from '@phosphor-icons/react'
import { PlatformInsights, PlatformMetrics } from '@/lib/types'

interface PlatformInsightsCardProps {
  platformInsights: PlatformInsights
}

const platformConfig = {
  tiktok: {
    name: 'TikTok',
    icon: TiktokLogo,
    color: 'from-pink-500/10 to-transparent border-pink-500/20',
    iconColor: 'text-pink-500'
  },
  instagram: {
    name: 'Instagram',
    icon: InstagramLogo,
    color: 'from-purple-500/10 to-transparent border-purple-500/20',
    iconColor: 'text-purple-500'
  },
  youtube: {
    name: 'YouTube',
    icon: YoutubeLogo,
    color: 'from-red-500/10 to-transparent border-red-500/20',
    iconColor: 'text-red-500'
  },
  meta: {
    name: 'Meta Ads',
    icon: FacebookLogo,
    color: 'from-blue-500/10 to-transparent border-blue-500/20',
    iconColor: 'text-blue-500'
  },
  twitter: {
    name: 'Twitter/X',
    icon: TwitterLogo,
    color: 'from-sky-500/10 to-transparent border-sky-500/20',
    iconColor: 'text-sky-500'
  }
}

export function PlatformInsightsCard({ platformInsights }: PlatformInsightsCardProps) {
  const sortedPlatforms = Object.entries(platformInsights)
    .filter(([, metrics]) => metrics.videosGenerated > 0)
    .sort(([, a], [, b]) => b.totalViews - a.totalViews)

  const totalVideos = Object.values(platformInsights).reduce((sum, m) => sum + m.videosGenerated, 0)
  const totalViews = Object.values(platformInsights).reduce((sum, m) => sum + m.totalViews, 0)

  if (sortedPlatforms.length === 0) {
    return (
      <Card>
        <CardContent className="py-12">
          <p className="text-center text-muted-foreground">No platform data available yet</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedPlatforms.map(([platform, metrics]) => {
          const config = platformConfig[platform as keyof typeof platformConfig]
          const Icon = config.icon
          
          return (
            <Card key={platform} className={`bg-gradient-to-br ${config.color}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Icon className={`w-5 h-5 ${config.iconColor}`} weight="fill" />
                    {config.name}
                  </CardTitle>
                  <Badge variant="secondary">
                    {((metrics.videosGenerated / totalVideos) * 100).toFixed(0)}%
                  </Badge>
                </div>
                <CardDescription>Platform performance overview</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <VideoCamera className="w-3 h-3" />
                      Videos
                    </p>
                    <p className="text-2xl font-bold">{metrics.videosGenerated}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      Views
                    </p>
                    <p className="text-2xl font-bold">{(metrics.totalViews / 1000).toFixed(1)}K</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      Engagement
                    </p>
                    <p className="text-2xl font-bold">{metrics.avgPerformance.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Avg Duration
                    </p>
                    <p className="text-2xl font-bold">{Math.floor(metrics.avgDuration)}s</p>
                  </div>
                </div>

                {Object.keys(metrics.contentTypes).length > 0 && (
                  <div className="pt-4 border-t">
                    <p className="text-xs font-semibold text-muted-foreground mb-3">Content Types</p>
                    <div className="space-y-2">
                      {Object.entries(metrics.contentTypes)
                        .sort(([, a], [, b]) => (b as number) - (a as number))
                        .slice(0, 3)
                        .map(([type, count]) => (
                          <div key={type} className="flex items-center justify-between text-sm">
                            <span className="capitalize text-muted-foreground">{type}</span>
                            <span className="font-semibold">{count as number}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {metrics.bestPerformingVideo && (
                  <div className="pt-4 border-t">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Best Performing</p>
                    <div className="bg-muted/30 rounded-lg p-3 space-y-1">
                      <p className="font-medium text-sm line-clamp-1">{metrics.bestPerformingVideo.title}</p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {(metrics.bestPerformingVideo.views / 1000).toFixed(1)}K
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {metrics.bestPerformingVideo.engagement}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChartLineUp className="w-5 h-5" />
            Platform Comparison
          </CardTitle>
          <CardDescription>Side-by-side performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3">Videos Generated</p>
              {sortedPlatforms.map(([platform, metrics]) => {
                const config = platformConfig[platform as keyof typeof platformConfig]
                return (
                  <div key={platform} className="space-y-2 mb-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <config.icon className={`w-4 h-4 ${config.iconColor}`} />
                        {config.name}
                      </span>
                      <span className="font-semibold">{metrics.videosGenerated} videos</span>
                    </div>
                    <Progress 
                      value={(metrics.videosGenerated / totalVideos) * 100}
                      className="h-2"
                    />
                  </div>
                )
              })}
            </div>

            <div>
              <p className="text-sm font-semibold mb-3">Total Views</p>
              {sortedPlatforms.map(([platform, metrics]) => {
                const config = platformConfig[platform as keyof typeof platformConfig]
                return (
                  <div key={platform} className="space-y-2 mb-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <config.icon className={`w-4 h-4 ${config.iconColor}`} />
                        {config.name}
                      </span>
                      <span className="font-semibold">{(metrics.totalViews / 1000).toFixed(1)}K views</span>
                    </div>
                    <Progress 
                      value={(metrics.totalViews / totalViews) * 100}
                      className="h-2"
                    />
                  </div>
                )
              })}
            </div>

            <div>
              <p className="text-sm font-semibold mb-3">Engagement Rate</p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {sortedPlatforms.map(([platform, metrics]) => {
                  const config = platformConfig[platform as keyof typeof platformConfig]
                  const Icon = config.icon
                  return (
                    <div key={platform} className="bg-muted/30 rounded-lg p-4 text-center">
                      <Icon className={`w-6 h-6 ${config.iconColor} mx-auto mb-2`} weight="fill" />
                      <p className="text-2xl font-bold">{metrics.avgPerformance.toFixed(1)}%</p>
                      <p className="text-xs text-muted-foreground mt-1">{config.name}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
