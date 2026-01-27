export interface SearchableContent {
  id: string
  type: 'video' | 'script' | 'trend' | 'product' | 'brand' | 'project' | 'storyboard' | 'music'
  title: string
  description?: string
  content?: string
  tags?: string[]
  category?: string
  platform?: string
  engagement?: number
  createdAt?: number
  url?: string
  thumbnail?: string
}

export interface SearchResult {
  item: SearchableContent
  score: number
  highlights: HighlightedField[]
}

export interface HighlightedField {
  field: string
  value: string
  matches: HighlightMatch[]
}

export interface HighlightMatch {
  start: number
  end: number
  text: string
}

export interface SearchSuggestion {
  text: string
  type: 'keyword' | 'category' | 'platform' | 'recent' | 'trending'
  count?: number
  icon?: string
}

export interface SearchOptions {
  type?: SearchableContent['type'][]
  category?: string
  platform?: string
  minEngagement?: number
  useAnalytics?: boolean
}

export class SearchEngine {
  private content: SearchableContent[] = []
  private recentSearches: string[] = []
  private trendingKeywords: string[] = [
    'viral hooks',
    'product trends',
    'brand deals',
    'content ideas',
    'youtube shorts',
    'tiktok trends',
    'instagram reels'
  ]

  constructor(initialContent: SearchableContent[] = []) {
    this.content = initialContent
    this.loadRecentSearches()
  }

  addContent(items: SearchableContent[]): void {
    this.content = [...this.content, ...items]
  }

  updateContent(items: SearchableContent[]): void {
    this.content = items
  }

  search(query: string, filters?: SearchOptions): SearchResult[] {
    if (!query.trim()) {
      return []
    }

    this.saveRecentSearch(query)

    const keywords = this.extractKeywords(query.toLowerCase())
    let results = this.content.map(item => {
      const score = this.calculateScore(item, keywords, query.toLowerCase(), filters?.useAnalytics)
      const highlights = this.findHighlights(item, keywords)
      
      return { item, score, highlights }
    })

    if (filters) {
      results = results.filter(result => {
        if (filters.type && !filters.type.includes(result.item.type)) return false
        if (filters.category && result.item.category !== filters.category) return false
        if (filters.platform && result.item.platform !== filters.platform) return false
        if (filters.minEngagement && (result.item.engagement || 0) < filters.minEngagement) return false
        return true
      })
    }

    return results
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 50)
  }

  getSuggestions(query: string): SearchSuggestion[] {
    const suggestions: SearchSuggestion[] = []
    const lowerQuery = query.toLowerCase().trim()

    if (!lowerQuery) {
      this.recentSearches.slice(0, 5).forEach(search => {
        suggestions.push({
          text: search,
          type: 'recent',
          icon: 'clock'
        })
      })

      try {
        const { searchAnalytics } = require('./searchAnalytics')
        const trending = searchAnalytics.getTrendingQueries(5)
        trending.forEach(tq => {
          suggestions.push({
            text: tq.query,
            type: 'trending',
            count: tq.count,
            icon: 'trending-up'
          })
        })
      } catch (e) {
        this.trendingKeywords.slice(0, 5).forEach(keyword => {
          suggestions.push({
            text: keyword,
            type: 'trending',
            icon: 'trending-up'
          })
        })
      }

      return suggestions
    }

    const keywordMatches = this.getKeywordSuggestions(lowerQuery)
    suggestions.push(...keywordMatches)

    const categoryMatches = this.getCategorySuggestions(lowerQuery)
    suggestions.push(...categoryMatches)

    const platformMatches = this.getPlatformSuggestions(lowerQuery)
    suggestions.push(...platformMatches)

    const recentMatches = this.recentSearches
      .filter(search => search.toLowerCase().includes(lowerQuery))
      .slice(0, 3)
      .map(text => ({ text, type: 'recent' as const, icon: 'clock' }))
    suggestions.push(...recentMatches)

    return suggestions.slice(0, 8)
  }

  private extractKeywords(query: string): string[] {
    return query
      .split(/\s+/)
      .filter(word => word.length > 1)
      .map(word => word.replace(/[^a-z0-9]/g, ''))
      .filter(word => word.length > 0)
  }

  private calculateScore(item: SearchableContent, keywords: string[], fullQuery: string, useAnalytics: boolean = true): number {
    let score = 0
    const titleLower = (item.title || '').toLowerCase()
    const descLower = (item.description || '').toLowerCase()
    const contentLower = (item.content || '').toLowerCase()
    const tagsLower = (item.tags || []).map(t => t.toLowerCase())

    if (titleLower.includes(fullQuery)) {
      score += 100
    }

    if (descLower.includes(fullQuery)) {
      score += 50
    }

    keywords.forEach(keyword => {
      if (titleLower.includes(keyword)) {
        score += 20
      }
      if (descLower.includes(keyword)) {
        score += 10
      }
      if (contentLower.includes(keyword)) {
        score += 5
      }
      if (tagsLower.some(tag => tag.includes(keyword))) {
        score += 15
      }
      if (item.category?.toLowerCase().includes(keyword)) {
        score += 10
      }
    })

    if (item.engagement) {
      score += Math.log10(item.engagement + 1)
    }

    if (item.createdAt) {
      const ageInDays = (Date.now() - item.createdAt) / (1000 * 60 * 60 * 24)
      if (ageInDays < 7) {
        score += 5
      }
    }

    if (useAnalytics) {
      try {
        const { searchAnalytics } = require('./searchAnalytics')
        const resultAnalytics = searchAnalytics.getResultAnalytics(item.id)
        
        if (resultAnalytics.clicks > 0) {
          score += resultAnalytics.clickThroughRate * 30
        }
        
        if (resultAnalytics.avgPosition > 0 && resultAnalytics.avgPosition <= 3) {
          score += 10
        }
      } catch (e) {
      }
    }

    return score
  }

  private findHighlights(item: SearchableContent, keywords: string[]): HighlightedField[] {
    const highlights: HighlightedField[] = []

    const fields = [
      { name: 'title', value: item.title },
      { name: 'description', value: item.description || '' },
      { name: 'content', value: item.content || '' }
    ]

    fields.forEach(({ name, value }) => {
      if (!value) return

      const matches: HighlightMatch[] = []
      const valueLower = value.toLowerCase()

      keywords.forEach(keyword => {
        let index = 0
        while (true) {
          index = valueLower.indexOf(keyword, index)
          if (index === -1) break

          matches.push({
            start: index,
            end: index + keyword.length,
            text: value.substring(index, index + keyword.length)
          })

          index += keyword.length
        }
      })

      if (matches.length > 0) {
        highlights.push({
          field: name,
          value,
          matches: matches.sort((a, b) => a.start - b.start)
        })
      }
    })

    return highlights
  }

  private getKeywordSuggestions(query: string): SearchSuggestion[] {
    const allKeywords = new Set<string>()
    
    this.content.forEach(item => {
      if (item.title.toLowerCase().includes(query)) {
        item.title.toLowerCase().split(/\s+/).forEach(word => allKeywords.add(word))
      }
      item.tags?.forEach(tag => {
        if (tag.toLowerCase().includes(query)) {
          allKeywords.add(tag.toLowerCase())
        }
      })
    })

    this.trendingKeywords
      .filter(keyword => keyword.toLowerCase().includes(query))
      .forEach(keyword => allKeywords.add(keyword))

    return Array.from(allKeywords)
      .filter(keyword => keyword.includes(query) && keyword !== query)
      .slice(0, 4)
      .map(text => ({ text, type: 'keyword' as const, icon: 'magnifying-glass' }))
  }

  private getCategorySuggestions(query: string): SearchSuggestion[] {
    const categories = new Set<string>()
    this.content.forEach(item => {
      if (item.category && item.category.toLowerCase().includes(query)) {
        categories.add(item.category)
      }
    })

    return Array.from(categories)
      .slice(0, 2)
      .map(text => ({
        text,
        type: 'category' as const,
        count: this.content.filter(item => item.category === text).length,
        icon: 'folder'
      }))
  }

  private getPlatformSuggestions(query: string): SearchSuggestion[] {
    const platforms = ['youtube', 'tiktok', 'instagram', 'twitter']
    
    return platforms
      .filter(platform => platform.includes(query))
      .slice(0, 2)
      .map(text => ({
        text,
        type: 'platform' as const,
        count: this.content.filter(item => item.platform === text).length,
        icon: 'video-camera'
      }))
  }

  private saveRecentSearch(query: string): void {
    const trimmed = query.trim()
    if (!trimmed) return

    this.recentSearches = [
      trimmed,
      ...this.recentSearches.filter(s => s !== trimmed)
    ].slice(0, 10)

    try {
      localStorage.setItem('recent-searches', JSON.stringify(this.recentSearches))
    } catch (e) {
      console.warn('Could not save recent searches:', e)
    }
  }

  private loadRecentSearches(): void {
    try {
      const stored = localStorage.getItem('recent-searches')
      if (stored) {
        this.recentSearches = JSON.parse(stored)
      }
    } catch (e) {
      console.warn('Could not load recent searches:', e)
    }
  }

  clearRecentSearches(): void {
    this.recentSearches = []
    try {
      localStorage.removeItem('recent-searches')
    } catch (e) {
      console.warn('Could not clear recent searches:', e)
    }
  }
}
