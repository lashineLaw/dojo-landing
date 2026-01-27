import { useMemo, useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { searchAnalytics, QueryAnalytics, TrendingQuery } from '@/lib/searchAnalytics'
import { AnalyticsExporter, AnalyticsExportData } from '@/lib/exportAnalytics'
import {
  MagnifyingGlass,
  TrendUp,
  TrendDown,
  ChartBar,
  Lightning,
  WarningCircle,
  ArrowsClockwise,
  Fire,
  Clock,
  Download,
  FileCsv,
  FileJs
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

export function SearchAnalyticsPanel() {
  const [stats, setStats] = useState(searchAnalytics.getSearchStats())
  const [popularQueries, setPopularQueries] = useState<QueryAnalytics[]>([])
  const [trendingQueries, setTrendingQueries] = useState<TrendingQuery[]>([])
  const [zeroResultQueries, setZeroResultQueries] = useState<QueryAnalytics[]>([])

  const refreshData = () => {
    setStats(searchAnalytics.getSearchStats())
    setPopularQueries(searchAnalytics.getPopularQueries(15))
    setTrendingQueries(searchAnalytics.getTrendingQueries(10))
    setZeroResultQueries(searchAnalytics.getZeroResultQueries(10))
  }

  useEffect(() => {
    refreshData()
  }, [])

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`
    }
    return num.toString()
  }

  const formatPercent = (num: number) => {
    return `${(num * 100).toFixed(1)}%`
  }

  const formatTime = (ms: number) => {
    if (ms < 1000) return `${Math.round(ms)}ms`
    return `${(ms / 1000).toFixed(1)}s`
  }

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return 'just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  const prepareExportData = (): AnalyticsExportData => {
    return {
      exportDate: new Date().toISOString(),
      exportTimestamp: Date.now(),
      stats,
      popularQueries,
      trendingQueries,
      zeroResultQueries
    }
  }

  const handleExportJSON = (includeRaw: boolean = false) => {
    try {
      const data = prepareExportData()
      AnalyticsExporter.exportToJSON(data, includeRaw)
      toast.success('Analytics exported as JSON', {
        description: 'Your search analytics report has been downloaded'
      })
    } catch (error) {
      toast.error('Export failed', {
        description: 'Could not export analytics data'
      })
    }
  }

  const handleExportCSV = (type: 'popular' | 'trending' | 'zero-results' | 'all') => {
    try {
      const data = prepareExportData()
      AnalyticsExporter.exportToCSV(data, type)
      toast.success('Analytics exported as CSV', {
        description: `Your ${type === 'all' ? 'full' : type} report has been downloaded`
      })
    } catch (error) {
      toast.error('Export failed', {
        description: 'Could not export analytics data'
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent via-purple-500 to-pink-500 flex items-center justify-center">
            <ChartBar className="w-5 h-5 text-white" weight="bold" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Search Analytics</h2>
            <p className="text-sm text-muted-foreground">
              Track popular queries and improve search results
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Export Format</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleExportJSON(false)} className="gap-2">
                <FileJs className="w-4 h-4" />
                Export as JSON
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExportCSV('all')} className="gap-2">
                <FileCsv className="w-4 h-4" />
                Export Full Report (CSV)
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Export Specific Data</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleExportCSV('popular')} className="gap-2 pl-6">
                Popular Queries (CSV)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExportCSV('trending')} className="gap-2 pl-6">
                Trending Queries (CSV)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExportCSV('zero-results')} className="gap-2 pl-6">
                Zero Results (CSV)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="sm" onClick={refreshData} className="gap-2">
            <ArrowsClockwise className="w-4 h-4" />
            Refresh
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 border-border/50 bg-card/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Total Searches</span>
            <MagnifyingGlass className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="text-2xl font-bold">{formatNumber(stats.totalSearches)}</div>
          <div className="text-xs text-muted-foreground mt-1">
            {stats.todaySearches} today
          </div>
        </Card>

        <Card className="p-4 border-border/50 bg-card/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Unique Queries</span>
            <Lightning className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="text-2xl font-bold">{formatNumber(stats.uniqueQueries)}</div>
          <div className="text-xs text-muted-foreground mt-1">
            {stats.weekSearches} this week
          </div>
        </Card>

        <Card className="p-4 border-border/50 bg-card/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Click-Through Rate</span>
            <TrendUp className="w-4 h-4 text-accent" />
          </div>
          <div className="text-2xl font-bold text-accent">{formatPercent(stats.overallCTR)}</div>
          <div className="text-xs text-muted-foreground mt-1">
            Avg {stats.avgResultsPerQuery.toFixed(1)} results/query
          </div>
        </Card>

        <Card className="p-4 border-border/50 bg-card/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Zero Results</span>
            <WarningCircle className="w-4 h-4 text-destructive" />
          </div>
          <div className="text-2xl font-bold text-destructive">
            {formatPercent(stats.zeroResultRate)}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Needs content
          </div>
        </Card>
      </div>

      <Tabs defaultValue="popular" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="popular" className="gap-2">
            <Fire className="w-4 h-4" />
            Popular
          </TabsTrigger>
          <TabsTrigger value="trending" className="gap-2">
            <TrendUp className="w-4 h-4" />
            Trending
          </TabsTrigger>
          <TabsTrigger value="zero-results" className="gap-2">
            <WarningCircle className="w-4 h-4" />
            Zero Results
          </TabsTrigger>
        </TabsList>

        <TabsContent value="popular" className="mt-4">
          <Card className="border-border/50">
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Most Popular Queries</h3>
                <p className="text-sm text-muted-foreground">
                  Top search queries by volume
                </p>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => handleExportCSV('popular')}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </Button>
            </div>
            <ScrollArea className="h-[400px]">
              <div className="p-4 space-y-3">
                {popularQueries.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <MagnifyingGlass className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No search data yet</p>
                  </div>
                ) : (
                  popularQueries.map((query, index) => (
                    <div
                      key={query.query}
                      className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                    >
                      <div className={cn(
                        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                        index === 0 && "bg-yellow-500/20 text-yellow-500",
                        index === 1 && "bg-gray-400/20 text-gray-400",
                        index === 2 && "bg-orange-500/20 text-orange-500",
                        index > 2 && "bg-muted text-muted-foreground"
                      )}>
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium truncate">{query.query}</span>
                          {query.trending && (
                            <Badge variant="outline" className="gap-1 text-xs border-accent text-accent">
                              <TrendUp className="w-3 h-3" />
                              Trending
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{query.count} searches</span>
                          <span>CTR: {formatPercent(query.clickThroughRate)}</span>
                          {query.avgClickPosition > 0 && (
                            <span>Avg pos: {query.avgClickPosition.toFixed(1)}</span>
                          )}
                          <span className="ml-auto">{formatTimeAgo(query.lastSearched)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </Card>
        </TabsContent>

        <TabsContent value="trending" className="mt-4">
          <Card className="border-border/50">
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Trending Queries</h3>
                <p className="text-sm text-muted-foreground">
                  Queries with the highest growth in the last 24 hours
                </p>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => handleExportCSV('trending')}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </Button>
            </div>
            <ScrollArea className="h-[400px]">
              <div className="p-4 space-y-3">
                {trendingQueries.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <TrendUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No trending queries yet</p>
                  </div>
                ) : (
                  trendingQueries.map((query, index) => (
                    <div
                      key={query.query}
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                        <Fire className="w-4 h-4 text-accent" weight="fill" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate mb-1">{query.query}</div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{query.count} searches</span>
                          <Badge 
                            variant="outline" 
                            className={cn(
                              "gap-1 text-xs",
                              query.growth > 100 && "border-accent text-accent",
                              query.growth <= 100 && query.growth > 50 && "border-yellow-500 text-yellow-500"
                            )}
                          >
                            <TrendUp className="w-3 h-3" />
                            +{query.growth.toFixed(0)}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </Card>
        </TabsContent>

        <TabsContent value="zero-results" className="mt-4">
          <Card className="border-border/50">
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Zero Result Queries</h3>
                <p className="text-sm text-muted-foreground">
                  Queries that returned no results - opportunities to add content
                </p>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => handleExportCSV('zero-results')}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </Button>
            </div>
            <ScrollArea className="h-[400px]">
              <div className="p-4 space-y-3">
                {zeroResultQueries.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <WarningCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No zero-result queries</p>
                  </div>
                ) : (
                  zeroResultQueries.map((query) => (
                    <div
                      key={query.query}
                      className="flex items-center gap-3 p-3 rounded-lg bg-destructive/10 hover:bg-destructive/20 transition-colors border border-destructive/20"
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center">
                        <WarningCircle className="w-4 h-4 text-destructive" weight="fill" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate mb-1">{query.query}</div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{query.count} failed searches</span>
                          <span className="ml-auto">{formatTimeAgo(query.lastSearched)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
