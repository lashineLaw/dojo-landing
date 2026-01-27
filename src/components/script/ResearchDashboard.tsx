import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { MagnifyingGlass, TrendUp, Package, Storefront, BookmarkSimple } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface ContentItem {
  id: string
  platform: string
  contentType: string
  title: string
  contentText: string
  hashtags: string[]
  category: string
  engagementScore: number
  views: number
  likes: number
  thumbnailUrl?: string
  createdAt: number
  saved?: boolean
}

type ContentPlatform = 'tiktok' | 'youtube' | 'instagram' | 'reddit' | 'amazon'
type ContentCategory = 'all' | 'beauty' | 'tech' | 'food' | 'fitness' | 'finance' | 'lifestyle'

export function ResearchDashboard() {
  const [savedContent, setSavedContent] = useKV<ContentItem[]>('research-saved-content', [])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState<ContentPlatform>('tiktok')
  const [selectedCategory, setSelectedCategory] = useState<ContentCategory>('all')
  const [searchResults, setSearchResults] = useState<ContentItem[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a search query')
      return
    }

    setIsSearching(true)
    try {
      const promptText = `You are a content research assistant. Generate realistic mock ${selectedPlatform} content results for the search query: "${searchQuery}"

Generate 6 diverse content items that would help a creator understand trends, products, and popular content in this niche.

Return as JSON with a "items" property containing an array of objects with:
- title: string (catchy title)
- contentText: string (brief excerpt or description)
- hashtags: string[] (3-5 relevant hashtags)
- category: string (beauty, tech, food, fitness, finance, or lifestyle)
- views: number (realistic view count)
- likes: number (realistic like count)
- engagementScore: number (0-1, calculated as engagement rate)

Format: {"items": [...]}`

      const response = await spark.llm(promptText, 'gpt-4o-mini', true)
      const data = JSON.parse(response)

      const items: ContentItem[] = (data.items || []).map((item: any, index: number) => ({
        id: `${selectedPlatform}-${Date.now()}-${index}`,
        platform: selectedPlatform,
        contentType: selectedPlatform === 'amazon' ? 'product' : selectedPlatform === 'reddit' ? 'post' : 'video',
        title: item.title,
        contentText: item.contentText,
        hashtags: item.hashtags || [],
        category: item.category || 'lifestyle',
        engagementScore: item.engagementScore || 0.5,
        views: item.views || 10000,
        likes: item.likes || 500,
        createdAt: Date.now(),
        saved: false
      }))

      setSearchResults(items)
      toast.success(`Found ${items.length} results`)
    } catch (error) {
      toast.error('Search failed. Please try again.')
      console.error(error)
    } finally {
      setIsSearching(false)
    }
  }

  const handleSaveContent = (item: ContentItem) => {
    const alreadySaved = (savedContent || []).some(saved => saved.id === item.id)
    
    if (alreadySaved) {
      setSavedContent((current) => (current || []).filter(saved => saved.id !== item.id))
      toast.success('Removed from saved')
    } else {
      setSavedContent((current) => [...(current || []), { ...item, saved: true }])
      toast.success('Saved for later')
    }
  }

  const isContentSaved = (itemId: string) => {
    return (savedContent || []).some(saved => saved.id === itemId)
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const platformIcons = {
    tiktok: '🎵',
    youtube: '▶️',
    instagram: '📷',
    reddit: '🔴',
    amazon: '📦'
  }

  const safeSavedContent = savedContent || []

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Content Research</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Research trending products, videos, and content across platforms to inspire your scripts
        </p>

        <div className="space-y-4">
          <div className="flex gap-3">
            <Select value={selectedPlatform} onValueChange={(value: ContentPlatform) => setSelectedPlatform(value)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tiktok">TikTok</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="reddit">Reddit</SelectItem>
                <SelectItem value="amazon">Amazon</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={(value: ContentCategory) => setSelectedCategory(value)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="beauty">Beauty</SelectItem>
                <SelectItem value="tech">Tech</SelectItem>
                <SelectItem value="food">Food</SelectItem>
                <SelectItem value="fitness">Fitness</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="lifestyle">Lifestyle</SelectItem>
              </SelectContent>
            </Select>

            <div className="relative flex-1">
              <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search for trends, products, hashtags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10"
              />
            </div>

            <Button onClick={handleSearch} disabled={isSearching} className="accent-glow-hover">
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="results" className="w-full">
        <TabsList>
          <TabsTrigger value="results">
            <MagnifyingGlass className="w-4 h-4 mr-2" />
            Results ({searchResults.length})
          </TabsTrigger>
          <TabsTrigger value="saved">
            <BookmarkSimple className="w-4 h-4 mr-2" />
            Saved ({safeSavedContent.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="results" className="mt-6">
          {searchResults.length === 0 ? (
            <Card className="p-12 text-center">
              <TrendUp className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Start Your Research</h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Search for trending content, products, and ideas across platforms to inspire your next script
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {searchResults.map((item) => (
                <Card key={item.id} className="hover:border-accent/50 transition-all group">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {platformIcons[item.platform as ContentPlatform]} {item.platform}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleSaveContent(item)}
                        className="h-8 w-8 p-0"
                      >
                        <BookmarkSimple
                          className={`w-4 h-4 ${isContentSaved(item.id) ? 'fill-accent text-accent' : ''}`}
                          weight={isContentSaved(item.id) ? 'fill' : 'regular'}
                        />
                      </Button>
                    </div>
                    <CardTitle className="text-sm line-clamp-2">{item.title}</CardTitle>
                    <div className="flex gap-2 flex-wrap mt-2">
                      {item.hashtags.slice(0, 3).map((tag, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground line-clamp-3 mb-3">
                      {item.contentText}
                    </p>
                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span>👁️ {formatNumber(item.views)}</span>
                      <span>❤️ {formatNumber(item.likes)}</span>
                      <span className="flex items-center gap-1">
                        <TrendUp className="w-3 h-3" />
                        {(item.engagementScore * 100).toFixed(1)}%
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="saved" className="mt-6">
          {safeSavedContent.length === 0 ? (
            <Card className="p-12 text-center">
              <BookmarkSimple className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Saved Content</h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Save interesting content from your research to reference later
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {safeSavedContent.map((item) => (
                <Card key={item.id} className="hover:border-accent/50 transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {platformIcons[item.platform as ContentPlatform]} {item.platform}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleSaveContent(item)}
                        className="h-8 w-8 p-0"
                      >
                        <BookmarkSimple className="w-4 h-4 fill-accent text-accent" weight="fill" />
                      </Button>
                    </div>
                    <CardTitle className="text-sm line-clamp-2">{item.title}</CardTitle>
                    <div className="flex gap-2 flex-wrap mt-2">
                      {item.hashtags.slice(0, 3).map((tag, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground line-clamp-3 mb-3">
                      {item.contentText}
                    </p>
                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span>👁️ {formatNumber(item.views)}</span>
                      <span>❤️ {formatNumber(item.likes)}</span>
                      <span className="flex items-center gap-1">
                        <TrendUp className="w-3 h-3" />
                        {(item.engagementScore * 100).toFixed(1)}%
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
