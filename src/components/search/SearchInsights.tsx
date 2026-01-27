import { useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { searchAnalytics, TrendingQuery } from '@/lib/searchAnalytics'
import { TrendUp, Fire, Lightning } from '@phosphor-icons/react'

interface SearchInsightsProps {
  query: string
}

export function SearchInsights({ query }: SearchInsightsProps) {
  const analytics = useMemo(() => {
    if (!query.trim()) return null
    return searchAnalytics.getQueryAnalytics(query)
  }, [query])

  const trendingQueries = useMemo(() => {
    return searchAnalytics.getTrendingQueries(3)
  }, [])

  if (!analytics && trendingQueries.length === 0) {
    return null
  }

  return (
    <div className="space-y-3 p-3 border-t border-border/50">
      {analytics && (
        <div className="space-y-2">
          <div className="text-xs font-medium text-muted-foreground">Search Insights</div>
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1">
              <Lightning className="w-3.5 h-3.5 text-accent" />
              <span className="text-muted-foreground">
                {analytics.count} searches
              </span>
            </div>
            {analytics.clickThroughRate > 0 && (
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">
                  CTR: {(analytics.clickThroughRate * 100).toFixed(0)}%
                </span>
              </div>
            )}
            {analytics.trending && (
              <Badge variant="outline" className="gap-1 text-xs border-accent text-accent h-5">
                <Fire className="w-3 h-3" weight="fill" />
                Trending
              </Badge>
            )}
          </div>
        </div>
      )}

      {!query && trendingQueries.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <Fire className="w-3.5 h-3.5 text-accent" weight="fill" />
            Trending Now
          </div>
          <div className="flex flex-wrap gap-1.5">
            {trendingQueries.map((tq) => (
              <Badge
                key={tq.query}
                variant="outline"
                className="gap-1.5 text-xs border-accent/50 text-accent hover:bg-accent/10 cursor-pointer"
              >
                <TrendUp className="w-3 h-3" />
                {tq.query}
                <span className="opacity-60">+{tq.growth.toFixed(0)}%</span>
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
