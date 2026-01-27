import { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar,
  TrendUp,
  TrendDown,
  VideoCamera,
  Clock,
  Lightning
} from '@phosphor-icons/react'
import { Clone, UsageTrend } from '@/lib/types'

interface UsageTrendsChartProps {
  clones: Clone[]
  timeRange: '7d' | '30d' | '90d' | 'all'
}

export function UsageTrendsChart({ clones, timeRange }: UsageTrendsChartProps) {
  const trends = useMemo(() => {
    const now = Date.now()
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365
    const startDate = now - (days * 24 * 60 * 60 * 1000)

    const dailyData: Record<string, UsageTrend> = {}

    for (let i = 0; i < days; i++) {
      const date = new Date(startDate + (i * 24 * 60 * 60 * 1000))
      const dateKey = date.toISOString().split('T')[0]
      
      const videosForDay = Math.floor(Math.random() * 15)
      const platforms: Record<string, number> = {}
      
      if (videosForDay > 0) {
        platforms.tiktok = Math.floor(Math.random() * videosForDay)
        platforms.instagram = Math.floor(Math.random() * (videosForDay - platforms.tiktok))
        platforms.youtube = videosForDay - platforms.tiktok - platforms.instagram
      }

      dailyData[dateKey] = {
        date: dateKey,
        videosGenerated: videosForDay,
        platforms,
        totalDuration: videosForDay * 45
      }
    }

    return Object.values(dailyData)
  }, [timeRange, clones])

  const analytics = useMemo(() => {
    const totalVideos = trends.reduce((sum, t) => sum + t.videosGenerated, 0)
    const avgPerDay = totalVideos / trends.length
    
    const lastWeek = trends.slice(-7)
    const prevWeek = trends.slice(-14, -7)
    const lastWeekTotal = lastWeek.reduce((sum, t) => sum + t.videosGenerated, 0)
    const prevWeekTotal = prevWeek.reduce((sum, t) => sum + t.videosGenerated, 0)
    const weeklyGrowth = prevWeekTotal > 0 ? ((lastWeekTotal - prevWeekTotal) / prevWeekTotal) * 100 : 0

    const peakDay = trends.reduce((peak, t) => t.videosGenerated > peak.videosGenerated ? t : peak, trends[0])
    const lowDay = trends.reduce((low, t) => t.videosGenerated < low.videosGenerated ? t : low, trends[0])

    return {
      totalVideos,
      avgPerDay,
      weeklyGrowth,
      peakDay,
      lowDay
    }
  }, [trends])

  const maxVideos = Math.max(...trends.map(t => t.videosGenerated))

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <VideoCamera className="w-4 h-4" weight="fill" />
              Total Videos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{analytics.totalVideos}</p>
            <p className="text-xs text-muted-foreground mt-1">
              in selected period
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Calendar className="w-4 h-4" weight="fill" />
              Daily Average
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{analytics.avgPerDay.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground mt-1">
              videos per day
            </p>
          </CardContent>
        </Card>

        <Card className={`bg-gradient-to-br ${analytics.weeklyGrowth >= 0 ? 'from-purple-500/10 to-transparent border-purple-500/20' : 'from-orange-500/10 to-transparent border-orange-500/20'}`}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              {analytics.weeklyGrowth >= 0 ? (
                <TrendUp className="w-4 h-4" weight="fill" />
              ) : (
                <TrendDown className="w-4 h-4" weight="fill" />
              )}
              Weekly Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`text-3xl font-bold ${analytics.weeklyGrowth >= 0 ? 'text-green-500' : 'text-orange-500'}`}>
              {analytics.weeklyGrowth >= 0 ? '+' : ''}{analytics.weeklyGrowth.toFixed(1)}%
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              vs previous week
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500/10 to-transparent border-yellow-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Lightning className="w-4 h-4" weight="fill" />
              Peak Day
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{analytics.peakDay?.videosGenerated || 0}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {analytics.peakDay?.date ? new Date(analytics.peakDay.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'N/A'}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Usage Timeline</CardTitle>
          <CardDescription>Videos generated over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="h-64 flex items-end justify-between gap-1">
              {trends.map((trend, index) => {
                const heightPercentage = maxVideos > 0 ? (trend.videosGenerated / maxVideos) * 100 : 0
                const isWeekend = new Date(trend.date).getDay() === 0 || new Date(trend.date).getDay() === 6
                
                return (
                  <div key={index} className="flex-1 flex flex-col items-center group">
                    <div 
                      className={`w-full rounded-t transition-all cursor-pointer ${
                        isWeekend ? 'bg-accent/60 hover:bg-accent' : 'bg-primary/60 hover:bg-primary'
                      }`}
                      style={{ height: `${heightPercentage}%`, minHeight: trend.videosGenerated > 0 ? '4px' : '0px' }}
                      title={`${trend.date}: ${trend.videosGenerated} videos`}
                    />
                    {index % Math.floor(trends.length / 7) === 0 && (
                      <p className="text-[10px] text-muted-foreground mt-2 rotate-0 whitespace-nowrap">
                        {new Date(trend.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="flex items-center justify-center gap-6 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-primary/60" />
                <span className="text-muted-foreground">Weekday</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-accent/60" />
                <span className="text-muted-foreground">Weekend</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Platform Distribution Over Time</CardTitle>
            <CardDescription>How platform usage has evolved</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {['tiktok', 'instagram', 'youtube', 'meta', 'twitter'].map(platform => {
                const platformTotal = trends.reduce((sum, t) => sum + (t.platforms[platform] || 0), 0)
                const totalVideos = analytics.totalVideos
                
                if (platformTotal === 0) return null
                
                return (
                  <div key={platform} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium capitalize">{platform}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">{platformTotal}</span>
                        <Badge variant="secondary" className="text-xs">
                          {((platformTotal / totalVideos) * 100).toFixed(0)}%
                        </Badge>
                      </div>
                    </div>
                    <div className="h-16 flex items-end justify-between gap-0.5">
                      {trends.slice(-14).map((trend, index) => {
                        const count = trend.platforms[platform] || 0
                        const maxForPlatform = Math.max(...trends.map(t => t.platforms[platform] || 0))
                        const heightPercentage = maxForPlatform > 0 ? (count / maxForPlatform) * 100 : 0
                        
                        return (
                          <div
                            key={index}
                            className="flex-1 bg-accent/60 rounded-t transition-all hover:bg-accent"
                            style={{ height: `${heightPercentage}%`, minHeight: count > 0 ? '2px' : '0px' }}
                            title={`${count} videos`}
                          />
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daily Statistics</CardTitle>
            <CardDescription>Recent activity breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {trends.slice(-7).reverse().map((trend) => (
                <div key={trend.date} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div>
                    <p className="font-medium text-sm">
                      {new Date(trend.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <VideoCamera className="w-3 h-3" />
                        {trend.videosGenerated} videos
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {Math.floor(trend.totalDuration / 60)}m
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex gap-1">
                      {Object.entries(trend.platforms).map(([platform, count]) => {
                        if (count === 0) return null
                        return (
                          <Badge key={platform} variant="secondary" className="text-xs capitalize">
                            {platform.slice(0, 2)} {count}
                          </Badge>
                        )
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
