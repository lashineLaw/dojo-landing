# Real-Time Search System Documentation

## Overview

A comprehensive real-time search system with intelligent keyword highlighting, auto-suggestions, and advanced filtering capabilities built for the Creator Studio platform.

## Features

### 🔍 Real-Time Search
- **Instant results** as you type with optimized debouncing
- **Smart relevance scoring** algorithm that prioritizes exact matches
- **Multi-field search** across titles, descriptions, content, tags, and categories
- **Engagement boosting** - popular content ranks higher
- **Recency scoring** - newer content gets a small boost

### ✨ Keyword Highlighting
- **Automatic highlighting** of search terms in results
- **Multi-match support** - all keyword occurrences are highlighted
- **Context-aware** - shows highlighted snippets with surrounding text
- **Truncation** - intelligently truncates long text while preserving highlights

### 💡 Smart Suggestions
- **Recent searches** - your last 10 searches persisted to localStorage
- **Trending keywords** - curated list of popular search terms
- **Category suggestions** - suggests relevant categories with result counts
- **Platform suggestions** - filters by platform (TikTok, YouTube, Instagram, etc.)
- **Keyword extraction** - suggests related keywords from content

### 🎯 Advanced Filtering
- **Content type filters** - Videos, Scripts, Trends, Products, Brands, Projects, Music
- **Platform filters** - Filter by social media platform
- **Category filters** - Browse by content category
- **Engagement filters** - Filter by minimum engagement threshold
- **Tab-based results** - Organize results by type with counts

### 💾 Persistent State
- **Search history** - Automatically saves recent searches
- **Searchable content** - Stores searchable items in useKV for persistence
- **Cross-session** - Search history persists across page reloads

## Components

### SearchBar
The main search input component with auto-suggestions.

```tsx
import { SearchBar } from '@/components/search/SearchBar'

<SearchBar
  value={searchQuery}
  onChange={setSearchQuery}
  onSearch={handleSearch}
  suggestions={suggestions}
  placeholder="Search templates, trends, products..."
  showFilters={true}
  activeFilters={activeFilters}
  onFilterToggle={handleFilterToggle}
/>
```

**Props:**
- `value: string` - Current search query
- `onChange: (value: string) => void` - Query change handler
- `onSearch: (query: string) => void` - Search submission handler
- `suggestions: SearchSuggestion[]` - Array of suggestions to display
- `placeholder?: string` - Input placeholder text
- `showFilters?: boolean` - Show/hide filter badges
- `activeFilters?: string[]` - Currently active filters
- `onFilterToggle?: (filter: string) => void` - Filter toggle handler

**Features:**
- Keyboard navigation (arrow keys, enter, escape)
- Click-outside to close suggestions
- Clear button when query is entered
- Visual states for focused/active

### SearchResults
Displays search results with highlighting and metadata.

```tsx
import { SearchResults } from '@/components/search/SearchResults'

<SearchResults
  results={searchResults}
  isLoading={isSearching}
  query={searchQuery}
  onResultClick={handleResultClick}
/>
```

**Props:**
- `results: SearchResult[]` - Array of search results
- `isLoading?: boolean` - Loading state
- `query: string` - Current search query (for empty state)
- `onResultClick?: (result: SearchResult) => void` - Result click handler

**Features:**
- Loading skeleton states
- Empty state with helpful message
- Result cards with thumbnails
- Type-specific icons and badge colors
- Engagement metrics display
- Tag display with overflow handling

### SearchPage
Complete search page with tabs and full functionality.

```tsx
import { SearchPage } from '@/components/search/SearchPage'

<SearchPage />
```

**Features:**
- Full-page search interface
- Tab-based result filtering (All, Videos, Scripts, Trends, Products)
- Result counts per category
- Empty state with search suggestions
- Mock data for demonstration

### HighlightedText
Utility component for rendering text with keyword highlights.

```tsx
import { HighlightedText } from '@/components/search/HighlightedText'

<HighlightedText 
  field={highlightField} 
  maxLength={200} 
  className="text-sm"
/>
```

**Props:**
- `field: HighlightedField` - Field with highlight matches
- `maxLength?: number` - Maximum text length before truncation
- `className?: string` - Additional CSS classes

### QuickSearch
Lightweight search component for embedding in other views.

```tsx
import { QuickSearch } from '@/components/search/QuickSearch'

<QuickSearch 
  onNavigateToSearch={(query) => {
    // Navigate to search page with query
    setActiveTool('search')
  }}
  placeholder="Quick search..."
/>
```

## Core Search Engine

### SearchEngine Class

The heart of the search system, located in `src/lib/search.ts`.

```tsx
import { SearchEngine, SearchableContent } from '@/lib/search'

// Initialize with content
const engine = new SearchEngine(initialContent)

// Add more content
engine.addContent(newItems)

// Search
const results = engine.search('viral hooks', {
  type: ['video', 'script'],
  category: 'Social Media',
  platform: 'tiktok',
  minEngagement: 1000
})

// Get suggestions
const suggestions = engine.getSuggestions('viral')

// Clear recent searches
engine.clearRecentSearches()
```

### SearchableContent Interface

```typescript
interface SearchableContent {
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
```

### Scoring Algorithm

The search engine uses a weighted scoring system:

1. **Exact phrase match in title**: +100 points
2. **Exact phrase match in description**: +50 points
3. **Individual keyword in title**: +20 points each
4. **Individual keyword in description**: +10 points each
5. **Individual keyword in content**: +5 points each
6. **Keyword in tags**: +15 points each
7. **Keyword in category**: +10 points
8. **Engagement boost**: log10(engagement + 1)
9. **Recency boost**: +5 points if created within last 7 days

Results are sorted by total score descending.

## Integration Guide

### Adding Search to Existing Content

1. **Transform your data to SearchableContent:**

```typescript
import { SearchableContent } from '@/lib/search'

const myScripts: Script[] = getScripts()

const searchableScripts: SearchableContent[] = myScripts.map(script => ({
  id: script.id,
  type: 'script',
  title: script.title,
  description: script.hook,
  content: script.content,
  tags: script.tags || [],
  category: 'Scripts',
  createdAt: script.createdAt,
  engagement: script.views
}))
```

2. **Store in searchable content:**

```typescript
import { useKV } from '@github/spark/hooks'

const [searchableContent, setSearchableContent] = useKV<SearchableContent[]>(
  'searchable-content',
  []
)

// Add your content
setSearchableContent(prev => [...prev, ...searchableScripts])
```

3. **Use the search engine:**

```typescript
import { useMemo } from 'react'
import { SearchEngine } from '@/lib/search'

const searchEngine = useMemo(() => {
  return new SearchEngine(searchableContent)
}, [searchableContent])
```

### Adding Search to a Custom Component

```typescript
import { useState, useMemo } from 'react'
import { SearchBar } from '@/components/search'
import { SearchEngine } from '@/lib/search'

function MyComponent() {
  const [query, setQuery] = useState('')
  const [content] = useKV<SearchableContent[]>('my-content', [])
  
  const engine = useMemo(() => new SearchEngine(content), [content])
  const suggestions = useMemo(() => engine.getSuggestions(query), [query, engine])
  
  const handleSearch = (searchQuery: string) => {
    const results = engine.search(searchQuery)
    // Do something with results
  }
  
  return (
    <SearchBar
      value={query}
      onChange={setQuery}
      onSearch={handleSearch}
      suggestions={suggestions}
    />
  )
}
```

## Styling

The search components use the app's theme system and are fully styled with Tailwind CSS.

### Key Styling Features:
- **Accent highlights** - Search matches use `bg-accent/40` 
- **Smooth animations** - Suggestions slide in with `animate-in` utilities
- **Hover effects** - Results scale slightly on hover
- **Type-specific colors** - Each content type has a unique badge color
- **Responsive** - Mobile-optimized with proper touch targets

### Customizing Highlight Color

Edit `src/components/search/HighlightedText.tsx`:

```tsx
<mark className="bg-yellow-400/40 text-yellow-900 font-medium px-0.5 rounded">
  {highlightText}
</mark>
```

## Performance Considerations

- **Debouncing**: Search executes with 300ms delay to avoid excessive re-renders
- **Memoization**: Search engine and suggestions are memoized
- **Virtualization**: Consider using react-virtual for 1000+ results
- **Lazy loading**: Results are limited to top 50 by default
- **LocalStorage**: Recent searches limited to 10 items
- **Keyboard navigation**: Optimized with useCallback to prevent re-renders

## Future Enhancements

- [ ] Fuzzy matching for typo tolerance
- [ ] Search result analytics
- [ ] Saved search queries
- [ ] Search filters persistence
- [ ] Voice search integration
- [ ] Search result previews/quick view
- [ ] Advanced boolean operators (AND, OR, NOT)
- [ ] Date range filtering
- [ ] Sort options (relevance, date, engagement)
- [ ] Export search results

## Examples

### Basic Search
```typescript
const results = searchEngine.search('viral hooks')
```

### Filtered Search
```typescript
const results = searchEngine.search('product review', {
  type: ['video'],
  platform: 'tiktok',
  minEngagement: 10000
})
```

### Multi-type Search
```typescript
const results = searchEngine.search('beauty', {
  type: ['video', 'product', 'trend']
})
```

## Troubleshooting

**No suggestions appearing:**
- Check that `suggestions` array is being passed to SearchBar
- Verify SearchEngine is initialized with content
- Check browser console for errors

**Highlights not showing:**
- Ensure search query matches content
- Check that HighlightedText is receiving correct field data
- Verify keyword extraction is working

**Results not persisting:**
- Check useKV hook is being used for searchable content
- Verify localStorage is not disabled in browser
- Check for errors in browser console

**Performance issues:**
- Reduce max results limit in search engine
- Add debouncing to search input
- Memoize expensive computations
- Consider virtualization for large result sets
