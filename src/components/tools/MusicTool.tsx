import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { MusicTrack } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MagnifyingGlass, Heart, Play } from '@phosphor-icons/react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'

export function MusicTool() {
  const [favorites, setFavorites] = useKV<string[]>('music-favorites', [])
  const [searchQuery, setSearchQuery] = useState('')
  const [filterGenre, setFilterGenre] = useState('all')
  const [filterMood, setFilterMood] = useState('all')

  const mockTracks: MusicTrack[] = [
    { id: '1', title: 'Upbeat Energy', artist: 'Audio Library', genre: 'Electronic', mood: 'Energetic', duration: 120, licensingType: 'free' },
    { id: '2', title: 'Chill Vibes', artist: 'Soundscape', genre: 'Ambient', mood: 'Calm', duration: 180, licensingType: 'attribution' },
    { id: '3', title: 'Epic Motivation', artist: 'Inspire Audio', genre: 'Orchestral', mood: 'Inspirational', duration: 150, licensingType: 'free' },
    { id: '4', title: 'Summer Breeze', artist: 'Coastal Sounds', genre: 'Acoustic', mood: 'Happy', duration: 135, licensingType: 'attribution' },
    { id: '5', title: 'Night Drive', artist: 'Urban Beats', genre: 'Hip Hop', mood: 'Chill', duration: 165, licensingType: 'paid' },
    { id: '6', title: 'Corporate Success', artist: 'Business Audio', genre: 'Corporate', mood: 'Professional', duration: 90, licensingType: 'free' },
  ]

  const safeFavorites = favorites || []

  const handleToggleFavorite = (trackId: string) => {
    setFavorites((current) => {
      const currentFavs = current || []
      if (currentFavs.includes(trackId)) {
        toast.success('Removed from favorites')
        return currentFavs.filter(id => id !== trackId)
      } else {
        toast.success('Added to favorites')
        return [...currentFavs, trackId]
      }
    })
  }

  const filteredTracks = mockTracks.filter(track => {
    const matchesSearch = searchQuery === '' ||
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.artist.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGenre = filterGenre === 'all' || track.genre === filterGenre
    const matchesMood = filterMood === 'all' || track.mood === filterMood
    return matchesSearch && matchesGenre && matchesMood
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Music Library</h2>
        <p className="text-muted-foreground text-sm">
          Browse copyright-safe music for your content · Powered by <span className="text-accent font-medium">hellothematic</span>
        </p>
      </div>

      <div className="flex gap-4 items-center flex-wrap">
        <div className="relative flex-1 min-w-64">
          <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tracks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterGenre} onValueChange={setFilterGenre}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Genre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Genres</SelectItem>
            <SelectItem value="Electronic">Electronic</SelectItem>
            <SelectItem value="Ambient">Ambient</SelectItem>
            <SelectItem value="Orchestral">Orchestral</SelectItem>
            <SelectItem value="Acoustic">Acoustic</SelectItem>
            <SelectItem value="Hip Hop">Hip Hop</SelectItem>
            <SelectItem value="Corporate">Corporate</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterMood} onValueChange={setFilterMood}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Mood" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Moods</SelectItem>
            <SelectItem value="Energetic">Energetic</SelectItem>
            <SelectItem value="Calm">Calm</SelectItem>
            <SelectItem value="Happy">Happy</SelectItem>
            <SelectItem value="Chill">Chill</SelectItem>
            <SelectItem value="Inspirational">Inspirational</SelectItem>
            <SelectItem value="Professional">Professional</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTracks.map((track) => (
          <Card key={track.id} className="hover:border-accent/50 transition-all">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-base mb-1">{track.title}</CardTitle>
                  <CardDescription className="text-xs">{track.artist}</CardDescription>
                </div>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleToggleFavorite(track.id)}
                  >
                    <Heart 
                      className="w-4 h-4" 
                      weight={safeFavorites.includes(track.id) ? "fill" : "regular"}
                      style={{ color: safeFavorites.includes(track.id) ? 'var(--accent)' : 'currentColor' }}
                    />
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="outline">{track.genre}</Badge>
                <Badge variant="outline">{track.mood}</Badge>
                <Badge variant={track.licensingType === 'free' ? 'default' : 'secondary'}>
                  {track.licensingType}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Duration: {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTracks.length === 0 && (
        <Card className="p-12 text-center">
          <CardDescription>
            No tracks found. Try adjusting your filters.
          </CardDescription>
        </Card>
      )}
    </div>
  )
}
