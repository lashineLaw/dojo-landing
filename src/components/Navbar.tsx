import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SearchBar } from '@/components/search/SearchBar'
import { SearchEngine } from '@/lib/search'
import {
  Bell,
  Sparkle,
  User,
  Plus,
  CaretDown
} from '@phosphor-icons/react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface NavbarProps {
  onSearch?: (query: string) => void
}

export function Navbar({ onSearch }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const searchEngine = useMemo(() => new SearchEngine([]), [])
  
  const suggestions = useMemo(() => {
    return searchEngine.getSuggestions(searchQuery)
  }, [searchQuery, searchEngine])

  const handleSearch = (query: string) => {
    onSearch?.(query)
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between gap-6 max-w-7xl">
        <div className="flex items-center gap-6 flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent via-purple-500 to-pink-500 flex items-center justify-center">
              <Sparkle className="w-5 h-5 text-white" weight="fill" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-sm font-bold text-foreground">Creator Studio</h1>
              <p className="text-[10px] text-muted-foreground leading-none">Professional Suite</p>
            </div>
          </div>

          <div className="flex-1 max-w-2xl">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={handleSearch}
              suggestions={suggestions}
              placeholder="Search templates, trends, products, brands..."
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            size="sm" 
            className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground hidden sm:flex"
          >
            <Plus className="w-4 h-4" weight="bold" />
            New Project
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" weight="duotone" />
                <Badge 
                  className="absolute -top-1 -right-1 w-4 h-4 p-0 flex items-center justify-center text-[10px] bg-destructive text-destructive-foreground"
                >
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <div className="flex flex-col gap-1 py-1">
                  <p className="text-sm font-medium">New trending template available</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <div className="flex flex-col gap-1 py-1">
                  <p className="text-sm font-medium">Project "Summer Campaign" completed</p>
                  <p className="text-xs text-muted-foreground">5 hours ago</p>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <div className="flex flex-col gap-1 py-1">
                  <p className="text-sm font-medium">Brand partnership opportunity</p>
                  <p className="text-xs text-muted-foreground">1 day ago</p>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                  <User className="w-4 h-4 text-white" weight="fill" />
                </div>
                <CaretDown className="w-3 h-3 text-muted-foreground" weight="bold" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile Settings</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Team</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  )
}
