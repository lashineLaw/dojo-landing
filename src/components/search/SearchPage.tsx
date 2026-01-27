import { useState, useEffect, useMemo } from 'react'
import { useKV } from '@github/spark/hooks'
import { SearchBar } from '@/components/search/SearchBar'
import { SearchResults } from '@/components/search/SearchResults'
import { SearchAnalyticsPanel } from '@/components/search/SearchAnalyticsPanel'
import { SearchTrendsCharts } from '@/components/search/SearchTrendsCharts'
import { SearchEngine, SearchableContent, SearchResult } from '@/lib/search'
import { searchAnalytics } from '@/lib/searchAnalytics'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import {
  MagnifyingGlass,
  Sparkle,
  Clock,
  TrendUp,
  ArrowsClockwise,
  ChartBar,
  ChartLineUp
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface SearchPageProps {
  className?: string
}

export function SearchPage({ className }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilters, setActiveFilters] = useState<string[]>([])
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [currentQueryId, setCurrentQueryId] = useState<string | null>(null)
  const [analyticsView, setAnalyticsView] = useState<'search' | 'analytics' | 'trends'>('search')
  
  const [savedContent] = useKV<SearchableContent[]>('searchable-content', [])

  const searchEngine = useMemo(() => {
    const engine = new SearchEngine(savedContent)
    
    const mockContent: SearchableContent[] = [
      {
        id: '1',
        type: 'video',
        title: 'Viral TikTok Hook Templates for 2024',
        description: 'Learn the best hooks that are crushing it on TikTok right now. Perfect for product reviews and tutorials.',
        content: 'Stop scrolling! Here are 10 viral hooks that will 10x your engagement...',
        tags: ['viral', 'hooks', 'tiktok', 'engagement'],
        category: 'Content Strategy',
        platform: 'tiktok',
        engagement: 125000,
        createdAt: Date.now() - 86400000 * 2,
        thumbnail: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=300&fit=crop'
      },
      {
        id: '2',
        type: 'trend',
        title: 'Instagram Reels Trending Sounds March 2024',
        description: 'Top performing sounds for Instagram Reels this month with engagement data.',
        tags: ['instagram', 'reels', 'trending', 'sounds'],
        category: 'Trends',
        platform: 'instagram',
        engagement: 89000,
        createdAt: Date.now() - 86400000,
        thumbnail: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&h=300&fit=crop'
      },
      {
        id: '3',
        type: 'product',
        title: 'Amazon Best Sellers Beauty Category',
        description: 'Top trending beauty products on Amazon with detailed analytics and review summaries.',
        content: 'Discover the hottest beauty products trending on Amazon...',
        tags: ['amazon', 'beauty', 'products', 'bestsellers'],
        category: 'Product Research',
        platform: 'amazon',
        engagement: 45000,
        createdAt: Date.now() - 86400000 * 3
      },
      {
        id: '4',
        type: 'script',
        title: 'YouTube Shorts Script Template - Tech Reviews',
        description: 'Proven script structure for tech product reviews on YouTube Shorts.',
        content: 'Hook: "This $50 gadget changed my workflow" Body: Show the problem, introduce solution...',
        tags: ['youtube', 'shorts', 'script', 'tech'],
        category: 'Templates',
        platform: 'youtube',
        engagement: 67000,
        createdAt: Date.now() - 86400000 * 5,
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop'
      },
      {
        id: '5',
        type: 'brand',
        title: 'Nike Creator Partnership Program',
        description: 'Partnership opportunities with Nike for fitness and lifestyle creators.',
        tags: ['nike', 'brand', 'partnership', 'fitness'],
        category: 'Brand Deals',
        engagement: 34000,
        createdAt: Date.now() - 86400000 * 7
      },
      {
        id: '6',
        type: 'video',
        title: 'How I Made $10k With Product Reviews',
        description: 'Complete breakdown of my Amazon affiliate strategy using TikTok and Instagram.',
        content: 'Month 1: Started with trending products from Amazon... Month 3: Hit $10k in commissions...',
        tags: ['amazon', 'affiliate', 'tutorial', 'monetization'],
        category: 'Case Study',
        platform: 'tiktok',
        engagement: 256000,
        createdAt: Date.now() - 86400000 * 4,
        thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop'
      },
      {
        id: '7',
        type: 'trend',
        title: 'Skincare Routine Trends Q1 2024',
        description: 'Analysis of trending skincare routines across TikTok and Instagram.',
        tags: ['skincare', 'beauty', 'trends', 'routine'],
        category: 'Trends',
        platform: 'tiktok',
        engagement: 178000,
        createdAt: Date.now() - 86400000 * 1,
        thumbnail: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop'
      },
      {
        id: '8',
        type: 'script',
        title: 'Unboxing Video Script Formula',
        description: 'The exact formula I use for every unboxing video that converts.',
        content: 'Intro (0-3s): Show the product. Build curiosity (3-10s): What makes it special...',
        tags: ['unboxing', 'script', 'formula', 'conversion'],
        category: 'Templates',
        engagement: 92000,
        createdAt: Date.now() - 86400000 * 6
      },
      {
        id: '9',
        type: 'product',
        title: 'Tech Gadgets Under $100 Trending Now',
        description: 'Curated list of affordable tech products with high engagement potential.',
        tags: ['tech', 'gadgets', 'budget', 'trending'],
        category: 'Product Research',
        engagement: 123000,
        createdAt: Date.now() - 86400000 * 2,
        thumbnail: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=300&fit=crop'
      },
      {
        id: '10',
        type: 'music',
        title: 'Upbeat Background Music for Product Videos',
        description: 'Royalty-free music tracks perfect for product demonstrations and reviews.',
        tags: ['music', 'royalty-free', 'background', 'upbeat'],
        category: 'Assets',
        engagement: 45000,
        createdAt: Date.now() - 86400000 * 8
      }
    ]

    engine.addContent(mockContent)
    return engine
  }, [savedContent])

  const suggestions = useMemo(() => {
    return searchEngine.getSuggestions(searchQuery)
  }, [searchQuery, searchEngine])

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      setCurrentQueryId(null)
      return
    }

    setIsSearching(true)
    
    setTimeout(() => {
      const filterTypes = activeFilters.length > 0 
        ? activeFilters as SearchableContent['type'][]
        : undefined

      const results = searchEngine.search(query, {
        type: filterTypes,
        useAnalytics: true
      })
      
      const queryId = searchAnalytics.trackSearch({
        query,
        resultCount: results.length,
        filters: filterTypes ? { type: filterTypes } : undefined
      })

      setSearchResults(results)
      setCurrentQueryId(queryId)
      setIsSearching(false)
    }, 300)
  }

  useEffect(() => {
    if (searchQuery.trim()) {
      handleSearch(searchQuery)
    } else {
      setSearchResults([])
      setCurrentQueryId(null)
    }
  }, [searchQuery, activeFilters])

  const handleFilterToggle = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    )
  }

  const handleResultClick = (result: SearchResult) => {
    if (currentQueryId) {
      const position = searchResults.findIndex(r => r.item.id === result.item.id) + 1
      searchAnalytics.trackClick({
        queryId: currentQueryId,
        resultId: result.item.id,
        position
      })
    }
    console.log('Result clicked:', result)
  }

  const filteredResults = useMemo(() => {
    if (activeTab === 'all') return searchResults

    return searchResults.filter(result => {
      switch (activeTab) {
        case 'videos':
          return result.item.type === 'video'
        case 'scripts':
          return result.item.type === 'script'
        case 'trends':
          return result.item.type === 'trend'
        case 'products':
          return result.item.type === 'product'
        default:
          return true
      }
    })
  }, [searchResults, activeTab])

  const getCategoryCount = (type: string) => {
    if (type === 'all') return searchResults.length
    return searchResults.filter(r => r.item.type === type).length
  }

  return (
    <div className={cn('h-full flex flex-col', className)}>
      {analyticsView === 'analytics' ? (
        <div>
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => setAnalyticsView('search')}
              className="gap-2 mb-4"
            >
              <MagnifyingGlass className="w-4 h-4" />
              Back to Search
            </Button>
          </div>
          <SearchAnalyticsPanel />
        </div>
      ) : analyticsView === 'trends' ? (
        <div>
          <div className="mb-6 flex items-center gap-2">
            <Button 
              variant="ghost" 
              onClick={() => setAnalyticsView('search')}
              className="gap-2"
            >
              <MagnifyingGlass className="w-4 h-4" />
              Back to Search
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setAnalyticsView('analytics')}
              className="gap-2"
            >
              <ChartBar className="w-4 h-4" />
              View Analytics
            </Button>
          </div>
          <SearchTrendsCharts />
        </div>
      ) : (
        <>
          <div className="mb-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent via-purple-500 to-pink-500 flex items-center justify-center">
                  <MagnifyingGlass className="w-6 h-6 text-white" weight="bold" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Search Everything</h1>
                  <p className="text-sm text-muted-foreground">
                    Find videos, scripts, trends, products, and more
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => setAnalyticsView('trends')}
                  className="gap-2"
                >
                  <ChartLineUp className="w-4 h-4" />
                  Trends
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setAnalyticsView('analytics')}
                  className="gap-2"
                >
                  <ChartBar className="w-4 h-4" />
                  Analytics
                </Button>
              </div>
            </div>

            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={handleSearch}
              suggestions={suggestions}
              showFilters={true}
              activeFilters={activeFilters}
              onFilterToggle={handleFilterToggle}
            />
          </div>

          {searchQuery && searchResults.length > 0 && (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-4">
              <TabsList>
                <TabsTrigger value="all" className="gap-2">
                  All
                  {getCategoryCount('all') > 0 && (
                    <span className="text-xs opacity-70">({getCategoryCount('all')})</span>
                  )}
                </TabsTrigger>
                <TabsTrigger value="videos" className="gap-2">
                  Videos
                  {getCategoryCount('video') > 0 && (
                    <span className="text-xs opacity-70">({getCategoryCount('video')})</span>
                  )}
                </TabsTrigger>
                <TabsTrigger value="scripts" className="gap-2">
                  Scripts
                  {getCategoryCount('script') > 0 && (
                    <span className="text-xs opacity-70">({getCategoryCount('script')})</span>
                  )}
                </TabsTrigger>
                <TabsTrigger value="trends" className="gap-2">
                  Trends
                  {getCategoryCount('trend') > 0 && (
                    <span className="text-xs opacity-70">({getCategoryCount('trend')})</span>
                  )}
                </TabsTrigger>
                <TabsTrigger value="products" className="gap-2">
                  Products
                  {getCategoryCount('product') > 0 && (
                    <span className="text-xs opacity-70">({getCategoryCount('product')})</span>
                  )}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          )}

          <div className="flex-1 min-h-0">
            {!searchQuery ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center max-w-md">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-accent/20 to-purple-500/20 mb-6">
                    <Sparkle className="w-10 h-10 text-accent" weight="duotone" />
                  </div>
                  <h2 className="text-2xl font-bold mb-3">Start Searching</h2>
                  <p className="text-muted-foreground mb-8">
                    Search through videos, scripts, trends, products, and more to fuel your content creation.
                  </p>
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-muted-foreground">Try searching for:</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {['viral hooks', 'product trends', 'youtube shorts', 'tiktok ideas'].map(suggestion => (
                        <Button
                          key={suggestion}
                          variant="outline"
                          size="sm"
                          onClick={() => setSearchQuery(suggestion)}
                          className="gap-2"
                        >
                          <TrendUp className="w-3.5 h-3.5" />
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <SearchResults
                results={filteredResults}
                isLoading={isSearching}
                query={searchQuery}
                onResultClick={handleResultClick}
              />
            )}
          </div>
        </>
      )}
    </div>
  )
}
