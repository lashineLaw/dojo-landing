import { useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { searchAnalytics, SearchQuery } from '@/lib/searchAnalytics'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar
} from 'recharts'
import {
  ChartLineUp,
  Calendar,
  Clock,
  TrendUp,
  Users,
  Target
} from '@phosphor-icons/react'

interface TrendData {
  timestamp: number
  date: string
  time: string
  searches: number
  uniqueQueries: number
  clicks: number
  ctr: number
  zeroResults: number
}

interface HourlyData {
  hour: string
  searches: number
  clicks: number
  ctr: number
}

interface CategoryData {
  name: string
  value: number
  percentage: number
  color: string
}

export function SearchTrendsCharts() {
  const queries = searchAnalytics.getAllQueries()

  const timeSeriesData = useMemo(() => {
    if (queries.length === 0) return []

    const now = Date.now()
    const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000
    
    const dailyMap = new Map<string, {
      searches: Set<string>
      uniqueQueries: Set<string>
      clicks: number
      zeroResults: number
    }>()

    queries.forEach((query) => {
      if (query.timestamp < thirtyDaysAgo) return
      
      const date = new Date(query.timestamp)
      const dateKey = date.toISOString().split('T')[0]
      
      if (!dailyMap.has(dateKey)) {
        dailyMap.set(dateKey, {
          searches: new Set(),
          uniqueQueries: new Set(),
          clicks: 0,
          zeroResults: 0
        })
      }
      
      const data = dailyMap.get(dateKey)!
      data.searches.add(query.id)
      data.uniqueQueries.add(query.query)
      if (query.clickedResultId) data.clicks++
      if (query.resultCount === 0) data.zeroResults++
    })

    const result: TrendData[] = []
    const sortedDates = Array.from(dailyMap.keys()).sort()
    
    sortedDates.forEach(dateKey => {
      const data = dailyMap.get(dateKey)!
      const searchCount = data.searches.size
      const ctr = searchCount > 0 ? data.clicks / searchCount : 0
      
      result.push({
        timestamp: new Date(dateKey).getTime(),
        date: new Date(dateKey).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        time: dateKey,
        searches: searchCount,
        uniqueQueries: data.uniqueQueries.size,
        clicks: data.clicks,
        ctr: ctr * 100,
        zeroResults: data.zeroResults
      })
    })

    return result
  }, [queries])

  const hourlyData = useMemo(() => {
    if (queries.length === 0) return []

    const now = Date.now()
    const oneDayAgo = now - 24 * 60 * 60 * 1000
    
    const hourlyMap = new Map<number, {
      searches: number
      clicks: number
    }>()

    for (let i = 0; i < 24; i++) {
      hourlyMap.set(i, { searches: 0, clicks: 0 })
    }

    queries.forEach((query) => {
      if (query.timestamp < oneDayAgo) return
      
      const hour = new Date(query.timestamp).getHours()
      const data = hourlyMap.get(hour)!
      data.searches++
      if (query.clickedResultId) data.clicks++
    })

    const result: HourlyData[] = []
    for (let i = 0; i < 24; i++) {
      const data = hourlyMap.get(i)!
      const ctr = data.searches > 0 ? (data.clicks / data.searches) * 100 : 0
      
      result.push({
        hour: `${i.toString().padStart(2, '0')}:00`,
        searches: data.searches,
        clicks: data.clicks,
        ctr
      })
    }

    return result
  }, [queries])

  const weekdayData = useMemo(() => {
    if (queries.length === 0) return []

    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const weekdayMap = new Map<number, {
      searches: number
      clicks: number
      uniqueQueries: Set<string>
    }>()

    for (let i = 0; i < 7; i++) {
      weekdayMap.set(i, { searches: 0, clicks: 0, uniqueQueries: new Set() })
    }

    queries.forEach((query) => {
      const day = new Date(query.timestamp).getDay()
      const data = weekdayMap.get(day)!
      data.searches++
      data.uniqueQueries.add(query.query)
      if (query.clickedResultId) data.clicks++
    })

    return weekdays.map((name, index) => {
      const data = weekdayMap.get(index)!
      return {
        name,
        searches: data.searches,
        clicks: data.clicks,
        uniqueQueries: data.uniqueQueries.size,
        ctr: data.searches > 0 ? (data.clicks / data.searches) * 100 : 0
      }
    })
  }, [queries])

  const performanceData = useMemo(() => {
    if (queries.length === 0) return []

    const total = queries.length
    const withClicks = queries.filter(q => q.clickedResultId).length
    const withResults = queries.filter(q => q.resultCount > 0).length
    const zeroResults = queries.filter(q => q.resultCount === 0).length

    return [
      {
        name: 'With Clicks',
        value: withClicks,
        percentage: (withClicks / total) * 100,
        color: 'oklch(0.72 0.20 195)'
      },
      {
        name: 'With Results (No Click)',
        value: withResults - withClicks,
        percentage: ((withResults - withClicks) / total) * 100,
        color: 'oklch(0.65 0.15 270)'
      },
      {
        name: 'Zero Results',
        value: zeroResults,
        percentage: (zeroResults / total) * 100,
        color: 'oklch(0.60 0.25 25)'
      }
    ]
  }, [queries])

  const engagementMetrics = useMemo(() => {
    if (queries.length === 0) return []

    const clickedQueries = queries.filter(q => q.clickedResultId && q.timeToClick)
    
    const avgTimeToClick = clickedQueries.length > 0
      ? clickedQueries.reduce((sum, q) => sum + (q.timeToClick || 0), 0) / clickedQueries.length
      : 0

    const avgPosition = clickedQueries.filter(q => q.clickPosition).length > 0
      ? clickedQueries.reduce((sum, q) => sum + (q.clickPosition || 0), 0) / clickedQueries.filter(q => q.clickPosition).length
      : 0

    const avgResults = queries.length > 0
      ? queries.reduce((sum, q) => sum + q.resultCount, 0) / queries.length
      : 0

    return [
      {
        metric: 'Avg Click Position',
        value: avgPosition.toFixed(1),
        fill: 'oklch(0.72 0.20 195)',
        normalizedValue: Math.max(0, 100 - (avgPosition * 10))
      },
      {
        metric: 'Avg Time to Click',
        value: `${(avgTimeToClick / 1000).toFixed(1)}s`,
        fill: 'oklch(0.65 0.15 270)',
        normalizedValue: Math.max(0, 100 - (avgTimeToClick / 100))
      },
      {
        metric: 'Avg Results',
        value: avgResults.toFixed(1),
        fill: 'oklch(0.55 0.12 300)',
        normalizedValue: Math.min(100, avgResults * 5)
      }
    ]
  }, [queries])

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <Card className="p-3 border-border/50 bg-card/95 backdrop-blur-sm">
          <p className="font-semibold mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-muted-foreground">{entry.name}:</span>
              <span className="font-medium">{entry.value.toFixed(2)}</span>
            </div>
          ))}
        </Card>
      )
    }
    return null
  }

  if (queries.length === 0) {
    return (
      <Card className="p-12 border-border/50 text-center">
        <ChartLineUp className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
        <h3 className="text-lg font-semibold mb-2">No Search Data Yet</h3>
        <p className="text-muted-foreground">
          Start searching to see trend visualizations and analytics
        </p>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 via-pink-500 to-accent flex items-center justify-center">
          <ChartLineUp className="w-5 h-5 text-white" weight="bold" />
        </div>
        <div>
          <h2 className="text-xl font-bold">Search Trends Over Time</h2>
          <p className="text-sm text-muted-foreground">
            Visual analytics and performance metrics
          </p>
        </div>
      </div>

      <Tabs defaultValue="timeline" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="timeline" className="gap-2">
            <Calendar className="w-4 h-4" />
            Timeline
          </TabsTrigger>
          <TabsTrigger value="hourly" className="gap-2">
            <Clock className="w-4 h-4" />
            Hourly
          </TabsTrigger>
          <TabsTrigger value="performance" className="gap-2">
            <Target className="w-4 h-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="engagement" className="gap-2">
            <Users className="w-4 h-4" />
            Engagement
          </TabsTrigger>
        </TabsList>

        <TabsContent value="timeline" className="mt-6 space-y-6">
          <Card className="p-6 border-border/50">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-1">Search Volume Trends (30 Days)</h3>
              <p className="text-sm text-muted-foreground">
                Daily search volume and unique queries over time
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={timeSeriesData}>
                <defs>
                  <linearGradient id="colorSearches" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.72 0.20 195)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="oklch(0.72 0.20 195)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorUnique" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.65 0.15 270)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="oklch(0.65 0.15 270)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.03 270)" opacity={0.3} />
                <XAxis 
                  dataKey="date" 
                  stroke="oklch(0.62 0.01 270)"
                  tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 12 }}
                />
                <YAxis 
                  stroke="oklch(0.62 0.01 270)"
                  tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  wrapperStyle={{ paddingTop: '20px' }}
                  iconType="circle"
                />
                <Area 
                  type="monotone" 
                  dataKey="searches" 
                  stroke="oklch(0.72 0.20 195)" 
                  strokeWidth={2}
                  fill="url(#colorSearches)" 
                  name="Total Searches"
                />
                <Area 
                  type="monotone" 
                  dataKey="uniqueQueries" 
                  stroke="oklch(0.65 0.15 270)" 
                  strokeWidth={2}
                  fill="url(#colorUnique)" 
                  name="Unique Queries"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 border-border/50">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-1">Click-Through Rate Trend</h3>
              <p className="text-sm text-muted-foreground">
                Daily CTR percentage showing user engagement
              </p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.03 270)" opacity={0.3} />
                <XAxis 
                  dataKey="date" 
                  stroke="oklch(0.62 0.01 270)"
                  tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 12 }}
                />
                <YAxis 
                  stroke="oklch(0.62 0.01 270)"
                  tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 12 }}
                  label={{ value: 'CTR %', angle: -90, position: 'insideLeft', fill: 'oklch(0.62 0.01 270)' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="ctr" 
                  stroke="oklch(0.72 0.20 195)" 
                  strokeWidth={3}
                  dot={{ fill: 'oklch(0.72 0.20 195)', r: 4 }}
                  activeDot={{ r: 6 }}
                  name="CTR %"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 border-border/50">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-1">Day of Week Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Search patterns by day of the week
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weekdayData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.03 270)" opacity={0.3} />
                <XAxis 
                  dataKey="name" 
                  stroke="oklch(0.62 0.01 270)"
                  tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 12 }}
                />
                <YAxis 
                  stroke="oklch(0.62 0.01 270)"
                  tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="searches" fill="oklch(0.72 0.20 195)" name="Searches" radius={[8, 8, 0, 0]} />
                <Bar dataKey="clicks" fill="oklch(0.65 0.15 270)" name="Clicks" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="hourly" className="mt-6 space-y-6">
          <Card className="p-6 border-border/50">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-1">Hourly Search Pattern (Last 24h)</h3>
              <p className="text-sm text-muted-foreground">
                Search activity by hour of day
              </p>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={hourlyData}>
                <defs>
                  <linearGradient id="hourlyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.72 0.20 195)" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="oklch(0.72 0.20 195)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.03 270)" opacity={0.3} />
                <XAxis 
                  dataKey="hour" 
                  stroke="oklch(0.62 0.01 270)"
                  tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 11 }}
                />
                <YAxis 
                  stroke="oklch(0.62 0.01 270)"
                  tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="searches" 
                  stroke="oklch(0.72 0.20 195)" 
                  strokeWidth={2}
                  fill="url(#hourlyGradient)" 
                  name="Searches"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 border-border/50">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-1">Hourly CTR Performance</h3>
              <p className="text-sm text-muted-foreground">
                Click-through rate by hour showing peak engagement times
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.03 270)" opacity={0.3} />
                <XAxis 
                  dataKey="hour" 
                  stroke="oklch(0.62 0.01 270)"
                  tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 11 }}
                />
                <YAxis 
                  stroke="oklch(0.62 0.01 270)"
                  tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 12 }}
                  label={{ value: 'CTR %', angle: -90, position: 'insideLeft', fill: 'oklch(0.62 0.01 270)' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="ctr" fill="oklch(0.65 0.15 270)" name="CTR %" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 border-border/50">
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-1">Search Result Distribution</h3>
                <p className="text-sm text-muted-foreground">
                  Breakdown of search outcomes
                </p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={performanceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.percentage.toFixed(1)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {performanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {performanceData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.name}</span>
                    </div>
                    <Badge variant="outline">{item.value} searches</Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 border-border/50">
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-1">Zero Results Trend</h3>
                <p className="text-sm text-muted-foreground">
                  Tracking searches with no results over time
                </p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={timeSeriesData}>
                  <defs>
                    <linearGradient id="zeroResultsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.60 0.25 25)" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="oklch(0.60 0.25 25)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.28 0.03 270)" opacity={0.3} />
                  <XAxis 
                    dataKey="date" 
                    stroke="oklch(0.62 0.01 270)"
                    tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 12 }}
                  />
                  <YAxis 
                    stroke="oklch(0.62 0.01 270)"
                    tick={{ fill: 'oklch(0.62 0.01 270)', fontSize: 12 }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="zeroResults" 
                    stroke="oklch(0.60 0.25 25)" 
                    strokeWidth={2}
                    fill="url(#zeroResultsGradient)" 
                    name="Zero Results"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="engagement" className="mt-6 space-y-6">
          <Card className="p-6 border-border/50">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-1">Engagement Metrics</h3>
              <p className="text-sm text-muted-foreground">
                Key performance indicators for search quality
              </p>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <RadialBarChart 
                cx="50%" 
                cy="50%" 
                innerRadius="20%" 
                outerRadius="90%" 
                data={engagementMetrics}
                startAngle={180}
                endAngle={0}
              >
                <RadialBar
                  background
                  dataKey="normalizedValue"
                  cornerRadius={10}
                />
                <Legend 
                  iconSize={10}
                  layout="vertical"
                  verticalAlign="middle"
                  align="right"
                  formatter={(value, entry: any) => (
                    <span className="text-sm">
                      {entry.payload.metric}: <strong>{entry.payload.value}</strong>
                    </span>
                  )}
                />
                <Tooltip content={<CustomTooltip />} />
              </RadialBarChart>
            </ResponsiveContainer>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {engagementMetrics.map((metric, index) => (
              <Card key={index} className="p-4 border-border/50 bg-gradient-to-br from-card to-secondary/20">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">{metric.metric}</span>
                  <TrendUp className="w-4 h-4 text-accent" />
                </div>
                <div className="text-3xl font-bold mb-1" style={{ color: metric.fill }}>
                  {metric.value}
                </div>
                <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${metric.normalizedValue}%`,
                      backgroundColor: metric.fill
                    }}
                  />
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
