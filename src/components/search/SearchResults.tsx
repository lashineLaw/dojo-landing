import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SearchResult } from '@/lib/search'
import { HighlightedText } from './HighlightedText'
import {
  FileText,
  VideoCamera,
  TrendUp,
  Package,
  Buildings,
  FolderOpen,
  MusicNotes,
  Eye,
  Heart,
  ArrowRight
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface SearchResultsProps {
  results: SearchResult[]
  isLoading?: boolean
  query: string
  onResultClick?: (result: SearchResult) => void
  className?: string
}

export function SearchResults({ 
  results, 
  isLoading = false, 
  query,
  onResultClick,
  className 
}: SearchResultsProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <VideoCamera className="w-5 h-5" weight="duotone" />
      case 'script':
        return <FileText className="w-5 h-5" weight="duotone" />
      case 'trend':
        return <TrendUp className="w-5 h-5" weight="duotone" />
      case 'product':
        return <Package className="w-5 h-5" weight="duotone" />
      case 'brand':
        return <Buildings className="w-5 h-5" weight="duotone" />
      case 'project':
        return <FolderOpen className="w-5 h-5" weight="duotone" />
      case 'music':
        return <MusicNotes className="w-5 h-5" weight="duotone" />
      default:
        return <FileText className="w-5 h-5" weight="duotone" />
    }
  }

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30'
      case 'script':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'trend':
        return 'bg-pink-500/20 text-pink-400 border-pink-500/30'
      case 'product':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'brand':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30'
      case 'project':
        return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
      case 'music':
        return 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  if (isLoading) {
    return (
      <div className={cn('space-y-4', className)}>
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="pb-3">
              <div className="h-6 bg-muted rounded w-3/4" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="h-4 bg-muted rounded w-full" />
                <div className="h-4 bg-muted rounded w-2/3" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className={cn('text-center py-16', className)}>
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted/50 mb-4">
          <VideoCamera className="w-8 h-8 text-muted-foreground" weight="duotone" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No results found</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          We couldn't find anything matching "{query}". Try different keywords or browse our categories.
        </p>
      </div>
    )
  }

  return (
    <ScrollArea className={cn('h-full', className)}>
      <div className="space-y-4 pb-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Found <span className="font-semibold text-foreground">{results.length}</span> results for "{query}"
          </p>
        </div>

        {results.map((result, index) => {
          const titleHighlight = result.highlights.find(h => h.field === 'title')
          const descHighlight = result.highlights.find(h => h.field === 'description')
          const contentHighlight = result.highlights.find(h => h.field === 'content')

          return (
            <Card 
              key={`${result.item.id}-${index}`}
              className={cn(
                'group cursor-pointer transition-all hover:shadow-lg hover:border-accent/50',
                'hover:-translate-y-0.5'
              )}
              onClick={() => onResultClick?.(result)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start gap-4">
                  {result.item.thumbnail && (
                    <div className="flex-shrink-0 w-24 h-24 rounded-md overflow-hidden bg-muted">
                      <img 
                        src={result.item.thumbnail} 
                        alt={result.item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 mb-2">
                      <span className={cn('text-muted-foreground mt-0.5', !result.item.thumbnail && 'text-accent')}>
                        {getTypeIcon(result.item.type)}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg leading-tight mb-2 group-hover:text-accent transition-colors">
                          {titleHighlight ? (
                            <HighlightedText field={titleHighlight} maxLength={100} />
                          ) : (
                            result.item.title
                          )}
                        </h3>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge className={cn('text-xs', getTypeBadgeColor(result.item.type))}>
                            {result.item.type}
                          </Badge>
                          {result.item.platform && (
                            <Badge variant="outline" className="text-xs">
                              {result.item.platform}
                            </Badge>
                          )}
                          {result.item.category && (
                            <Badge variant="secondary" className="text-xs">
                              {result.item.category}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                {(descHighlight || result.item.description) && (
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {descHighlight ? (
                      <HighlightedText field={descHighlight} maxLength={200} />
                    ) : (
                      result.item.description
                    )}
                  </p>
                )}

                {contentHighlight && !descHighlight && (
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    <HighlightedText field={contentHighlight} maxLength={200} />
                  </p>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    {result.item.engagement && (
                      <div className="flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{result.item.engagement.toLocaleString()}</span>
                      </div>
                    )}
                    {result.item.tags && result.item.tags.length > 0 && (
                      <div className="flex items-center gap-1">
                        {result.item.tags.slice(0, 3).map((tag, i) => (
                          <Badge key={i} variant="outline" className="text-xs px-1.5 py-0">
                            #{tag}
                          </Badge>
                        ))}
                        {result.item.tags.length > 3 && (
                          <span className="text-muted-foreground">+{result.item.tags.length - 3}</span>
                        )}
                      </div>
                    )}
                  </div>

                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className="gap-1.5 group-hover:gap-2.5 transition-all opacity-0 group-hover:opacity-100"
                  >
                    View
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </ScrollArea>
  )
}
