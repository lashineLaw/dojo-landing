import { useState, useMemo } from 'react'
import { SearchBar } from '@/components/search/SearchBar'
import { SearchEngine } from '@/lib/search'

interface QuickSearchProps {
  onNavigateToSearch?: (query: string) => void
  placeholder?: string
  className?: string
}

export function QuickSearch({ 
  onNavigateToSearch, 
  placeholder = 'Quick search...',
  className 
}: QuickSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const searchEngine = useMemo(() => new SearchEngine([]), [])
  
  const suggestions = useMemo(() => {
    return searchEngine.getSuggestions(searchQuery)
  }, [searchQuery, searchEngine])

  const handleSearch = (query: string) => {
    if (query.trim()) {
      onNavigateToSearch?.(query)
    }
  }

  return (
    <SearchBar
      value={searchQuery}
      onChange={setSearchQuery}
      onSearch={handleSearch}
      suggestions={suggestions}
      placeholder={placeholder}
      className={className}
    />
  )
}
