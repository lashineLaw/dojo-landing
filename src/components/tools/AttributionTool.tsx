import { useState } from 'react'
import { RevenueData } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { TrendUp, TrendDown } from '@phosphor-icons/react'

export function AttributionTool() {
  const [activePlatform, setActivePlatform] = useState('all')

  const mockRevenue: RevenueData[] = [
    { platform: 'youtube', amount: 12543.67, period: 'This Month', growth: 15.3 },
    { platform: 'tiktok', amount: 8234.21, period: 'This Month', growth: 22.7 },
    { platform: 'instagram', amount: 5621.89, period: 'This Month', growth: -3.2 },
  ]

  const totalRevenue = mockRevenue.reduce((sum, r) => sum + r.amount, 0)
  const avgGrowth = mockRevenue.reduce((sum, r) => sum + r.growth, 0) / mockRevenue.length

  const getPlatformColor = (platform: RevenueData['platform']) => {
    switch (platform) {
      case 'youtube': return 'bg-red-500/20 text-red-400 border-red-500/50'
      case 'tiktok': return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
      case 'instagram': return 'bg-pink-500/20 text-pink-400 border-pink-500/50'
      default: return 'bg-accent/20 text-accent border-accent/50'
    }
  }

  const monthlyTrend = [
    { month: 'Jan', revenue: 18234 },
    { month: 'Feb', revenue: 21456 },
    { month: 'Mar', revenue: 19877 },
    { month: 'Apr', revenue: 23421 },
    { month: 'May', revenue: 25198 },
    { month: 'Jun', revenue: 26399 },
  ]

  const topContent = [
    { title: 'How I Grew My Channel to 100K', revenue: 3245, platform: 'youtube' },
    { title: 'Viral TikTok Strategy 2024', revenue: 2876, platform: 'tiktok' },
    { title: 'Instagram Reels Masterclass', revenue: 2134, platform: 'instagram' },
    { title: 'Content Creation Tips', revenue: 1987, platform: 'youtube' },
    { title: 'Behind The Scenes', revenue: 1654, platform: 'instagram' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Attribution & Revenue</h2>
        <p className="text-muted-foreground text-sm">
          Track all revenue streams powered by HelloThematic
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-accent/50">
          <CardHeader className="pb-3">
            <CardDescription className="text-xs">Total Revenue</CardDescription>
            <CardTitle className="text-3xl font-mono">${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-1 text-sm">
              {avgGrowth >= 0 ? (
                <TrendUp className="w-4 h-4 text-green-400" />
              ) : (
                <TrendDown className="w-4 h-4 text-red-400" />
              )}
              <span className={avgGrowth >= 0 ? 'text-green-400' : 'text-red-400'}>
                {Math.abs(avgGrowth).toFixed(1)}%
              </span>
              <span className="text-muted-foreground text-xs">vs last month</span>
            </div>
          </CardContent>
        </Card>

        {mockRevenue.map((revenue) => (
          <Card key={revenue.platform} className={getPlatformColor(revenue.platform)}>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs uppercase">{revenue.platform}</CardDescription>
              <CardTitle className="text-2xl font-mono">${revenue.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-1 text-sm">
                {revenue.growth >= 0 ? (
                  <TrendUp className="w-4 h-4" />
                ) : (
                  <TrendDown className="w-4 h-4" />
                )}
                <span>{Math.abs(revenue.growth).toFixed(1)}%</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activePlatform} onValueChange={setActivePlatform}>
        <TabsList>
          <TabsTrigger value="all">All Platforms</TabsTrigger>
          <TabsTrigger value="youtube">YouTube</TabsTrigger>
          <TabsTrigger value="tiktok">TikTok</TabsTrigger>
          <TabsTrigger value="instagram">Instagram</TabsTrigger>
        </TabsList>

        <TabsContent value={activePlatform} className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Revenue Trend</CardTitle>
              <CardDescription>Last 6 months performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {monthlyTrend.map((data) => {
                  const maxRevenue = Math.max(...monthlyTrend.map(m => m.revenue))
                  const percentage = (data.revenue / maxRevenue) * 100
                  
                  return (
                    <div key={data.month} className="flex items-center gap-4">
                      <span className="text-sm font-medium w-12">{data.month}</span>
                      <div className="flex-1 bg-muted rounded-full h-8 overflow-hidden">
                        <div 
                          className="bg-accent h-full flex items-center justify-end pr-3 transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        >
                          <span className="text-xs font-mono text-accent-foreground">
                            ${data.revenue.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Top Performing Content</CardTitle>
              <CardDescription>Highest revenue generators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topContent.map((content, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium mb-1">{content.title}</h4>
                      <Badge variant="outline" className={getPlatformColor(content.platform as RevenueData['platform'])}>
                        {content.platform}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-mono font-semibold text-accent">
                        ${content.revenue.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/30 bg-accent/5">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                Powered by HelloThematic
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Revenue analytics powered by HelloThematic integration. Data syncs automatically from YouTube AdSense, TikTok Creator Fund, and Instagram monetization.
              </CardDescription>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
