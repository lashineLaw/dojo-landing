import { useState, useEffect, useRef, useCallback } from 'react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { SearchInsights } from '@/components/search/SearchInsights'
import {
  MagnifyingGlass,
  Clock,
  TrendUp,
  Folder,
  VideoCamera,
  X,
  Funnel
} from '@phosphor-icons/react'
import { SearchSuggestion } from '@/lib/search'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onSearch: (query: string) => void
  suggestions: SearchSuggestion[]
  placeholder?: string
  className?: string
  showFilters?: boolean
  activeFilters?: string[]
  onFilterToggle?: (filter: string) => void
}

export function SearchBar({
  value,
  onChange,
  onSearch,
  suggestions,
  placeholder = 'Search templates, trends, products, brands...',
  className,
  showFilters = false,
  activeFilters = [],
  onFilterToggle
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const showSuggestions = isFocused && (suggestions.length > 0 || value.length > 0)

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!showSuggestions) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => 
        prev < suggestions.length - 1 ? prev + 1 : prev
      )
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => prev > 0 ? prev - 1 : -1)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        const suggestion = suggestions[selectedIndex]
        onChange(suggestion.text)
        onSearch(suggestion.text)
        setIsFocused(false)
        inputRef.current?.blur()
      } else {
        onSearch(value)
        setIsFocused(false)
        inputRef.current?.blur()
      }
    } else if (e.key === 'Escape') {
      setIsFocused(false)
      inputRef.current?.blur()
    }
  }, [showSuggestions, suggestions, selectedIndex, value, onChange, onSearch])

  useEffect(() => {
    setSelectedIndex(-1)
  }, [suggestions])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    onChange(suggestion.text)
    onSearch(suggestion.text)
    setIsFocused(false)
    inputRef.current?.blur()
  }

  const getIcon = (suggestion: SearchSuggestion) => {
    switch (suggestion.type) {
      case 'recent':
        return <Clock className="w-4 h-4" />
      case 'trending':
        return <TrendUp className="w-4 h-4" />
      case 'category':
        return <Folder className="w-4 h-4" />
      case 'platform':
        return <VideoCamera className="w-4 h-4" />
      default:
        return <MagnifyingGlass className="w-4 h-4" />
    }
  }

  const filters = [
    { id: 'video', label: 'Videos' },
    { id: 'script', label: 'Scripts' },
    { id: 'trend', label: 'Trends' },
    { id: 'product', label: 'Products' },
    { id: 'brand', label: 'Brands' }
  ]

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      <div className="relative">
        <MagnifyingGlass 
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none z-10" 
          weight="bold"
        />
        <Input
          ref={inputRef}
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          className={cn(
            'pl-10 pr-10 h-11 bg-background/50 border-border transition-all',
            'focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent',
            isFocused && 'ring-2 ring-accent border-accent'
          )}
        />
        {value && (
          <button
            onClick={() => {
              onChange('')
              inputRef.current?.focus()
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {showFilters && (
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <Funnel className="w-4 h-4 text-muted-foreground" />
          {filters.map(filter => (
            <Badge
              key={filter.id}
              variant={activeFilters.includes(filter.id) ? 'default' : 'outline'}
              className={cn(
                'cursor-pointer transition-all hover:scale-105',
                activeFilters.includes(filter.id) 
                  ? 'bg-accent text-accent-foreground hover:bg-accent/90' 
                  : 'hover:bg-accent/20'
              )}
              onClick={() => onFilterToggle?.(filter.id)}
            >
              {filter.label}
            </Badge>
          ))}
        </div>
      )}

      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-lg overflow-hidden z-50 animate-in fade-in-0 slide-in-from-top-2 duration-200">
          <ScrollArea className="max-h-[400px]">
            <div className="p-2">
              {suggestions.length === 0 && value.length > 0 ? (
                <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                  No suggestions found
                </div>
              ) : (
                <>
                  {suggestions.map((suggestion, index) => (
                    <div key={`${suggestion.type}-${suggestion.text}-${index}`}>
                      {index > 0 && suggestions[index - 1].type !== suggestion.type && (
                        <Separator className="my-2" />
                      )}
                      <button
                        onClick={() => handleSuggestionClick(suggestion)}
                        className={cn(
                          'w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors text-left',
                          'hover:bg-accent/20',
                          selectedIndex === index && 'bg-accent/30'
                        )}
                      >
                        <span className="text-muted-foreground flex-shrink-0">
                          {getIcon(suggestion)}
                        </span>
                        <span className="flex-1 truncate font-medium">
                          {suggestion.text}
                        </span>
                        {suggestion.count !== undefined && (
                          <Badge variant="secondary" className="text-xs">
                            {suggestion.count}
                          </Badge>
                        )}
                        {suggestion.type === 'trending' && (
                          <Badge className="text-xs bg-destructive/20 text-destructive border-destructive/30">
                            Trending
                          </Badge>
                        )}
                      </button>
                    </div>
                  ))}
                </>
              )}
            </div>
          </ScrollArea>
          <SearchInsights query={value} />
        </div>
      )}
    </div>
  )
}
