import { useState, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  VideoCamera,
  Clock,
  TrendUp,
  ChartLine,
  Eye,
  Heart,
  Fire,
  Calendar,
  TrendDown,
  Trophy,
  Target,
  Lightning
} from '@phosphor-icons/react'
import { Clone, PlatformInsights } from '@/lib/types'
import { PlatformInsightsCard } from './PlatformInsightsCard'
import { UsageTrendsChart } from './UsageTrendsChart'

interface CloneAnalyticsDashboardProps {
  clones: Clone[]
}

export function CloneAnalyticsDashboard({ clones }: CloneAnalyticsDashboardProps) {
  const [selectedClone, setSelectedClone] = useState<string>('all')
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d')

  const filteredClones = useMemo(() => {
    if (selectedClone === 'all') return clones
    return clones.filter(c => c.id === selectedClone)
  }, [clones, selectedClone])

  const activeClones = filteredClones.filter(c => c.status === 'active')
  const totalVideos = filteredClones.reduce((sum, c) => sum + c.analytics.totalVideosGenerated, 0)
  const totalDuration = filteredClones.reduce((sum, c) => sum + c.analytics.totalDuration, 0)
  const totalRevenue = filteredClones.reduce((sum, c) => sum + c.analytics.licensingRevenue, 0)

  const aggregatedMetrics = useMemo(() => {
    let totalViews = 0
    let totalEngagement = 0
    let videoCount = 0

    filteredClones.forEach(clone => {
      if (clone.analytics.performanceMetrics) {
        totalViews += clone.analytics.performanceMetrics.totalViews
        totalEngagement += clone.analytics.performanceMetrics.totalEngagement
        videoCount += clone.analytics.totalVideosGenerated
      }
    })

    return {
      totalViews,
      totalEngagement,
      avgEngagementRate: videoCount > 0 ? (totalEngagement / totalViews) * 100 : 0,
      avgViewsPerVideo: videoCount > 0 ? totalViews / videoCount : 0
    }
  }, [filteredClones])

  const platformData: Record<string, number> = {}
  filteredClones.forEach(clone => {
    Object.entries(clone.analytics.platformBreakdown).forEach(([platform, count]) => {
      platformData[platform] = (platformData[platform] || 0) + count
    })
  })

  const aggregatedPlatformInsights = useMemo(() => {
    const insights: PlatformInsights = {
      tiktok: { videosGenerated: 0, totalViews: 0, totalEngagement: 0, avgPerformance: 0, contentTypes: {}, avgDuration: 0, postingFrequency: 0 },
      instagram: { videosGenerated: 0, totalViews: 0, totalEngagement: 0, avgPerformance: 0, contentTypes: {}, avgDuration: 0, postingFrequency: 0 },
      youtube: { videosGenerated: 0, totalViews: 0, totalEngagement: 0, avgPerformance: 0, contentTypes: {}, avgDuration: 0, postingFrequency: 0 },
      meta: { videosGenerated: 0, totalViews: 0, totalEngagement: 0, avgPerformance: 0, contentTypes: {}, avgDuration: 0, postingFrequency: 0 },
      twitter: { videosGenerated: 0, totalViews: 0, totalEngagement: 0, avgPerformance: 0, contentTypes: {}, avgDuration: 0, postingFrequency: 0 }
    }

    filteredClones.forEach(clone => {
      if (clone.analytics.platformInsights) {
        Object.entries(clone.analytics.platformInsights).forEach(([platform, metrics]) => {
          const key = platform as keyof PlatformInsights
          insights[key].videosGenerated += metrics.videosGenerated
          insights[key].totalViews += metrics.totalViews
          insights[key].totalEngagement += metrics.totalEngagement
          insights[key].avgDuration += metrics.avgDuration
          insights[key].postingFrequency += metrics.postingFrequency
          
          Object.entries(metrics.contentTypes).forEach(([type, count]) => {
            insights[key].contentTypes[type] = (insights[key].contentTypes[type] || 0) + (count as number)
          })
        })
      }
    })

    Object.keys(insights).forEach((platform) => {
      const key = platform as keyof PlatformInsights
      const videoCount = insights[key].videosGenerated
      if (videoCount > 0) {
        insights[key].avgPerformance = insights[key].totalEngagement / insights[key].totalViews * 100
        insights[key].avgDuration = insights[key].avgDuration / filteredClones.length
      }
    })

    return insights
  }, [filteredClones])

  const topPerformers = useMemo(() => {
    return filteredClones
      .filter(c => c.analytics.performanceMetrics)
      .sort((a, b) => (b.analytics.performanceMetrics?.totalViews || 0) - (a.analytics.performanceMetrics?.totalViews || 0))
      .slice(0, 3)
  }, [filteredClones])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-3">
          <Select value={selectedClone} onValueChange={setSelectedClone}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="All Clones" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Clones</SelectItem>
              {clones.map(clone => (
                <SelectItem key={clone.id} value={clone.id}>
                  {clone.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={timeRange} onValueChange={(v) => setTimeRange(v as typeof timeRange)}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <VideoCamera className="w-4 h-4" weight="fill" />
              Total Videos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{totalVideos}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Across {activeClones.length} active clone{activeClones.length !== 1 ? 's' : ''}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Eye className="w-4 h-4" weight="fill" />
              Total Views
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{(aggregatedMetrics.totalViews / 1000).toFixed(1)}K</p>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round(aggregatedMetrics.avgViewsPerVideo)} avg per video
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Heart className="w-4 h-4" weight="fill" />
              Engagement Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{aggregatedMetrics.avgEngagementRate.toFixed(1)}%</p>
            <p className="text-xs text-muted-foreground mt-1">
              {aggregatedMetrics.totalEngagement.toLocaleString()} total engagements
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendUp className="w-4 h-4" weight="fill" />
              Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">${totalRevenue.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">
              From {filteredClones.reduce((sum, c) => sum + c.analytics.activeContracts, 0)} contracts
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">
            <ChartLine className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="platforms">
            <Target className="w-4 h-4 mr-2" />
            Platforms
          </TabsTrigger>
          <TabsTrigger value="trends">
            <Calendar className="w-4 h-4 mr-2" />
            Trends
          </TabsTrigger>
          <TabsTrigger value="performance">
            <Trophy className="w-4 h-4 mr-2" />
            Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Clone Performance</CardTitle>
                <CardDescription>Video generation by clone</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredClones.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">No clones yet</p>
                ) : (
                  filteredClones.map((clone) => (
                    <div key={clone.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-sm">{clone.name}</p>
                          <Badge variant="secondary" className="text-xs capitalize">
                            {clone.status}
                          </Badge>
                        </div>
                        <p className="text-sm font-semibold">{clone.analytics.totalVideosGenerated} videos</p>
                      </div>
                      <Progress 
                        value={totalVideos > 0 ? (clone.analytics.totalVideosGenerated / totalVideos) * 100 : 0} 
                        className="h-2"
                      />
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Platform Distribution</CardTitle>
                <CardDescription>Where your clone-generated videos are used</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.keys(platformData).length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">No platform data yet</p>
                ) : (
                  Object.entries(platformData)
                    .sort(([, a], [, b]) => b - a)
                    .map(([platform, count]) => (
                      <div key={platform} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm capitalize">{platform}</p>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold">{count} videos</p>
                            <span className="text-xs text-muted-foreground">
                              ({((count / totalVideos) * 100).toFixed(0)}%)
                            </span>
                          </div>
                        </div>
                        <Progress 
                          value={totalVideos > 0 ? (count / totalVideos) * 100 : 0} 
                          className="h-2"
                        />
                      </div>
                    ))
                )}
              </CardContent>
            </Card>
          </div>

          {topPerformers.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Fire className="w-5 h-5 text-orange-500" weight="fill" />
                  Top Performing Clones
                </CardTitle>
                <CardDescription>Based on total views and engagement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topPerformers.map((clone, index) => (
                    <div key={clone.id} className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 font-bold text-lg">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{clone.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {clone.analytics.totalVideosGenerated} videos · {(clone.analytics.performanceMetrics?.totalViews || 0).toLocaleString()} views
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-green-500">
                          {clone.analytics.performanceMetrics?.avgEngagementRate.toFixed(1)}%
                        </p>
                        <p className="text-xs text-muted-foreground">engagement</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="platforms" className="mt-6">
          <PlatformInsightsCard platformInsights={aggregatedPlatformInsights} />
        </TabsContent>

        <TabsContent value="trends" className="mt-6">
          <UsageTrendsChart clones={filteredClones} timeRange={timeRange} />
        </TabsContent>

        <TabsContent value="performance" className="mt-6">
          <div className="space-y-6">
            {filteredClones.map((clone) => (
              <Card key={clone.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{clone.name}</CardTitle>
                      <CardDescription>{clone.description || 'No description'}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="capitalize">
                      {clone.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Videos Generated</p>
                      <p className="text-2xl font-bold">{clone.analytics.totalVideosGenerated}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Duration</p>
                      <p className="text-2xl font-bold">{Math.floor(clone.analytics.totalDuration / 60)}m</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Active Contracts</p>
                      <p className="text-2xl font-bold">{clone.analytics.activeContracts}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Revenue</p>
                      <p className="text-2xl font-bold">${clone.analytics.licensingRevenue.toLocaleString()}</p>
                    </div>
                  </div>

                  {clone.analytics.performanceMetrics && (
                    <div className="mt-6 pt-6 border-t">
                      <h4 className="font-semibold mb-4">Performance Metrics</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Views</p>
                          <p className="text-xl font-bold">{clone.analytics.performanceMetrics.totalViews.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Engagement</p>
                          <p className="text-xl font-bold">{clone.analytics.performanceMetrics.totalEngagement.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Engagement Rate</p>
                          <p className="text-xl font-bold text-green-500">{clone.analytics.performanceMetrics.avgEngagementRate.toFixed(1)}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Quality Score</p>
                          <p className="text-xl font-bold text-accent">{clone.analytics.performanceMetrics.qualityScore}/100</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
