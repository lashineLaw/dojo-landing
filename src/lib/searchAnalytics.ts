export interface SearchQuery {
  id: string
  query: string
  timestamp: number
  resultCount: number
  filters?: {
    type?: string[]
    category?: string
    platform?: string
  }
  clickedResultId?: string
  clickPosition?: number
  timeToClick?: number
}

export interface QueryAnalytics {
  query: string
  count: number
  avgResultCount: number
  avgClickPosition: number
  clickThroughRate: number
  avgTimeToClick: number
  lastSearched: number
  trending: boolean
}

export interface ResultAnalytics {
  contentId: string
  impressions: number
  clicks: number
  clickThroughRate: number
  avgPosition: number
  queries: string[]
}

export interface TrendingQuery {
  query: string
  count: number
  growth: number
  category?: string
}

export class SearchAnalytics {
  private queries: SearchQuery[] = []
  private readonly STORAGE_KEY = 'search-analytics-queries'
  private readonly MAX_QUERIES = 1000

  constructor() {
    this.loadQueries()
  }

  trackSearch(params: {
    query: string
    resultCount: number
    filters?: SearchQuery['filters']
  }): string {
    const queryId = `search_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    const searchQuery: SearchQuery = {
      id: queryId,
      query: params.query.toLowerCase().trim(),
      timestamp: Date.now(),
      resultCount: params.resultCount,
      filters: params.filters
    }

    this.queries.push(searchQuery)
    
    if (this.queries.length > this.MAX_QUERIES) {
      this.queries = this.queries.slice(-this.MAX_QUERIES)
    }

    this.saveQueries()
    return queryId
  }

  trackClick(params: {
    queryId: string
    resultId: string
    position: number
  }): void {
    const query = this.queries.find(q => q.id === params.queryId)
    
    if (query) {
      query.clickedResultId = params.resultId
      query.clickPosition = params.position
      query.timeToClick = Date.now() - query.timestamp
      this.saveQueries()
    }
  }

  getQueryAnalytics(query: string): QueryAnalytics | null {
    const normalizedQuery = query.toLowerCase().trim()
    const relevantQueries = this.queries.filter(q => q.query === normalizedQuery)

    if (relevantQueries.length === 0) {
      return null
    }

    const clickedQueries = relevantQueries.filter(q => q.clickedResultId)
    const totalResultCount = relevantQueries.reduce((sum, q) => sum + q.resultCount, 0)
    const totalClickPosition = clickedQueries.reduce((sum, q) => sum + (q.clickPosition || 0), 0)
    const totalTimeToClick = clickedQueries.reduce((sum, q) => sum + (q.timeToClick || 0), 0)

    const now = Date.now()
    const recentCount = relevantQueries.filter(q => now - q.timestamp < 24 * 60 * 60 * 1000).length
    const olderCount = relevantQueries.filter(q => 
      now - q.timestamp >= 24 * 60 * 60 * 1000 && 
      now - q.timestamp < 48 * 60 * 60 * 1000
    ).length

    return {
      query: normalizedQuery,
      count: relevantQueries.length,
      avgResultCount: totalResultCount / relevantQueries.length,
      avgClickPosition: clickedQueries.length > 0 ? totalClickPosition / clickedQueries.length : 0,
      clickThroughRate: clickedQueries.length / relevantQueries.length,
      avgTimeToClick: clickedQueries.length > 0 ? totalTimeToClick / clickedQueries.length : 0,
      lastSearched: Math.max(...relevantQueries.map(q => q.timestamp)),
      trending: recentCount > olderCount && recentCount >= 2
    }
  }

  getPopularQueries(limit: number = 10): QueryAnalytics[] {
    const queryMap = new Map<string, SearchQuery[]>()

    this.queries.forEach(query => {
      const normalized = query.query
      if (!queryMap.has(normalized)) {
        queryMap.set(normalized, [])
      }
      queryMap.get(normalized)!.push(query)
    })

    const analytics: QueryAnalytics[] = []
    queryMap.forEach((queries, queryText) => {
      const clickedQueries = queries.filter(q => q.clickedResultId)
      const totalResultCount = queries.reduce((sum, q) => sum + q.resultCount, 0)
      const totalClickPosition = clickedQueries.reduce((sum, q) => sum + (q.clickPosition || 0), 0)
      const totalTimeToClick = clickedQueries.reduce((sum, q) => sum + (q.timeToClick || 0), 0)

      const now = Date.now()
      const recentCount = queries.filter(q => now - q.timestamp < 24 * 60 * 60 * 1000).length
      const olderCount = queries.filter(q => 
        now - q.timestamp >= 24 * 60 * 60 * 1000 && 
        now - q.timestamp < 48 * 60 * 60 * 1000
      ).length

      analytics.push({
        query: queryText,
        count: queries.length,
        avgResultCount: totalResultCount / queries.length,
        avgClickPosition: clickedQueries.length > 0 ? totalClickPosition / clickedQueries.length : 0,
        clickThroughRate: clickedQueries.length / queries.length,
        avgTimeToClick: clickedQueries.length > 0 ? totalTimeToClick / clickedQueries.length : 0,
        lastSearched: Math.max(...queries.map(q => q.timestamp)),
        trending: recentCount > olderCount && recentCount >= 2
      })
    })

    return analytics
      .sort((a, b) => b.count - a.count)
      .slice(0, limit)
  }

  getTrendingQueries(limit: number = 10): TrendingQuery[] {
    const now = Date.now()
    const oneDayAgo = now - 24 * 60 * 60 * 1000
    const twoDaysAgo = now - 48 * 60 * 60 * 1000

    const queryMap = new Map<string, { recent: number; older: number }>()

    this.queries.forEach(query => {
      const normalized = query.query
      if (!queryMap.has(normalized)) {
        queryMap.set(normalized, { recent: 0, older: 0 })
      }

      const data = queryMap.get(normalized)!
      if (query.timestamp >= oneDayAgo) {
        data.recent++
      } else if (query.timestamp >= twoDaysAgo) {
        data.older++
      }
    })

    const trending: TrendingQuery[] = []
    queryMap.forEach((data, query) => {
      if (data.recent > 0) {
        const growth = data.older > 0 
          ? ((data.recent - data.older) / data.older) * 100
          : data.recent * 100

        if (growth > 0) {
          trending.push({
            query,
            count: data.recent,
            growth
          })
        }
      }
    })

    return trending
      .sort((a, b) => b.growth - a.growth)
      .slice(0, limit)
  }

  getResultAnalytics(contentId: string): ResultAnalytics {
    const impressions = this.queries.filter(q => 
      q.resultCount > 0
    ).length

    const clicks = this.queries.filter(q => q.clickedResultId === contentId)
    const positions = clicks.map(q => q.clickPosition || 0).filter(p => p > 0)
    const queries = new Set(clicks.map(q => q.query))

    return {
      contentId,
      impressions,
      clicks: clicks.length,
      clickThroughRate: impressions > 0 ? clicks.length / impressions : 0,
      avgPosition: positions.length > 0 
        ? positions.reduce((sum, p) => sum + p, 0) / positions.length 
        : 0,
      queries: Array.from(queries)
    }
  }

  getZeroResultQueries(limit: number = 20): QueryAnalytics[] {
    const zeroResultMap = new Map<string, SearchQuery[]>()

    this.queries
      .filter(q => q.resultCount === 0)
      .forEach(query => {
        const normalized = query.query
        if (!zeroResultMap.has(normalized)) {
          zeroResultMap.set(normalized, [])
        }
        zeroResultMap.get(normalized)!.push(query)
      })

    const analytics: QueryAnalytics[] = []
    zeroResultMap.forEach((queries, queryText) => {
      analytics.push({
        query: queryText,
        count: queries.length,
        avgResultCount: 0,
        avgClickPosition: 0,
        clickThroughRate: 0,
        avgTimeToClick: 0,
        lastSearched: Math.max(...queries.map(q => q.timestamp)),
        trending: false
      })
    })

    return analytics
      .sort((a, b) => b.count - a.count)
      .slice(0, limit)
  }

  getSearchStats() {
    const now = Date.now()
    const oneDayAgo = now - 24 * 60 * 60 * 1000
    const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000

    const totalSearches = this.queries.length
    const todaySearches = this.queries.filter(q => q.timestamp >= oneDayAgo).length
    const weekSearches = this.queries.filter(q => q.timestamp >= oneWeekAgo).length
    const uniqueQueries = new Set(this.queries.map(q => q.query)).size
    const queriesWithClicks = this.queries.filter(q => q.clickedResultId).length
    const queriesWithZeroResults = this.queries.filter(q => q.resultCount === 0).length

    const avgResultsPerQuery = this.queries.reduce((sum, q) => sum + q.resultCount, 0) / totalSearches

    return {
      totalSearches,
      todaySearches,
      weekSearches,
      uniqueQueries,
      overallCTR: totalSearches > 0 ? queriesWithClicks / totalSearches : 0,
      zeroResultRate: totalSearches > 0 ? queriesWithZeroResults / totalSearches : 0,
      avgResultsPerQuery: isNaN(avgResultsPerQuery) ? 0 : avgResultsPerQuery
    }
  }

  getAllQueries(): SearchQuery[] {
    return [...this.queries]
  }

  clearAnalytics(): void {
    this.queries = []
    this.saveQueries()
  }

  private saveQueries(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.queries))
    } catch (e) {
      console.warn('Could not save search analytics:', e)
    }
  }

  private loadQueries(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      if (stored) {
        this.queries = JSON.parse(stored)
      }
    } catch (e) {
      console.warn('Could not load search analytics:', e)
      this.queries = []
    }
  }
}

export const searchAnalytics = new SearchAnalytics()
