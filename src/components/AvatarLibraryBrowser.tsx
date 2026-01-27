import { useState } from 'react'
import { AIAvatar, AvatarCustomization } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { 
  MagnifyingGlass, 
  Funnel, 
  Star, 
  Play,
  SlidersHorizontal,
  Check
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { filterAvatars } from '@/lib/avatarLibrary'
import { toast } from 'sonner'

interface AvatarLibraryBrowserProps {
  onSelectAvatar: (avatar: AIAvatar, customization?: AvatarCustomization) => void
  selectedAvatarId?: string
}

export function AvatarLibraryBrowser({ onSelectAvatar, selectedAvatarId }: AvatarLibraryBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [genderFilters, setGenderFilters] = useState<string[]>([])
  const [ageFilters, setAgeFilters] = useState<string[]>([])
  const [styleFilters, setStyleFilters] = useState<string[]>([])
  const [toneFilters, setToneFilters] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const [customizingAvatar, setCustomizingAvatar] = useState<AIAvatar | null>(null)
  const [previewAvatar, setPreviewAvatar] = useState<AIAvatar | null>(null)
  
  const [customization, setCustomization] = useState<Omit<AvatarCustomization, 'avatarId'>>({
    voicePace: 'normal',
    emotion: 'neutral',
    outfitStyle: 'business',
    backgroundSetting: 'office',
    gestures: 'moderate'
  })

  const filteredAvatars = filterAvatars({
    gender: genderFilters.length > 0 ? genderFilters : undefined,
    ageRange: ageFilters.length > 0 ? ageFilters : undefined,
    style: styleFilters.length > 0 ? styleFilters : undefined,
    tone: toneFilters.length > 0 ? toneFilters : undefined,
    searchQuery: searchQuery || undefined
  })

  const toggleFilter = (value: string, filters: string[], setFilters: (f: string[]) => void) => {
    if (filters.includes(value)) {
      setFilters(filters.filter(f => f !== value))
    } else {
      setFilters([...filters, value])
    }
  }

  const handleSelectAvatar = (avatar: AIAvatar) => {
    setCustomizingAvatar(avatar)
  }

  const handleConfirmSelection = () => {
    if (customizingAvatar) {
      onSelectAvatar(customizingAvatar, {
        avatarId: customizingAvatar.id,
        ...customization
      })
      toast.success(`${customizingAvatar.name} selected!`)
      setCustomizingAvatar(null)
    }
  }

  const handlePreview = (avatar: AIAvatar) => {
    setPreviewAvatar(avatar)
    toast.info('Preview feature coming soon!')
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3 items-center">
        <div className="relative flex-1">
          <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search avatars by name, style, or use case..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          variant={showFilters ? "default" : "outline"}
          onClick={() => setShowFilters(!showFilters)}
          className="min-w-[100px]"
        >
          <Funnel className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {showFilters && (
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">Gender</Label>
              <div className="flex flex-wrap gap-2">
                {['male', 'female', 'non-binary'].map(gender => (
                  <Badge
                    key={gender}
                    variant={genderFilters.includes(gender) ? "default" : "outline"}
                    className="cursor-pointer capitalize"
                    onClick={() => toggleFilter(gender, genderFilters, setGenderFilters)}
                  >
                    {gender}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Age Range</Label>
              <div className="flex flex-wrap gap-2">
                {['18-25', '26-35', '36-45', '46-55', '55+'].map(age => (
                  <Badge
                    key={age}
                    variant={ageFilters.includes(age) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleFilter(age, ageFilters, setAgeFilters)}
                  >
                    {age}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Style</Label>
              <div className="flex flex-wrap gap-2">
                {['professional', 'casual', 'energetic', 'authentic', 'authoritative', 'friendly'].map(style => (
                  <Badge
                    key={style}
                    variant={styleFilters.includes(style) ? "default" : "outline"}
                    className="cursor-pointer capitalize"
                    onClick={() => toggleFilter(style, styleFilters, setStyleFilters)}
                  >
                    {style}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Tone</Label>
              <div className="flex flex-wrap gap-2">
                {['warm', 'confident', 'enthusiastic', 'calm', 'persuasive', 'trustworthy'].map(tone => (
                  <Badge
                    key={tone}
                    variant={toneFilters.includes(tone) ? "default" : "outline"}
                    className="cursor-pointer capitalize"
                    onClick={() => toggleFilter(tone, toneFilters, setToneFilters)}
                  >
                    {tone}
                  </Badge>
                ))}
              </div>
            </div>

            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => {
                setGenderFilters([])
                setAgeFilters([])
                setStyleFilters([])
                setToneFilters([])
                setSearchQuery('')
              }}
            >
              Clear All Filters
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between text-sm">
        <p className="text-muted-foreground">
          Showing {filteredAvatars.length} avatar{filteredAvatars.length !== 1 ? 's' : ''}
        </p>
      </div>

      <ScrollArea className="h-[600px] pr-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredAvatars.map((avatar) => (
            <Card
              key={avatar.id}
              className={cn(
                "cursor-pointer transition-all hover:border-accent",
                selectedAvatarId === avatar.id && "border-accent border-2"
              )}
              onClick={() => handleSelectAvatar(avatar)}
            >
              <CardContent className="p-4 space-y-3">
                <div className="relative">
                  <img
                    src={avatar.thumbnail}
                    alt={avatar.name}
                    className="w-full aspect-square rounded-lg bg-muted object-cover"
                  />
                  {selectedAvatarId === avatar.id && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                      <Check className="w-4 h-4 text-accent-foreground" weight="bold" />
                    </div>
                  )}
                  <Button
                    size="sm"
                    variant="secondary"
                    className="absolute bottom-2 right-2"
                    onClick={(e) => {
                      e.stopPropagation()
                      handlePreview(avatar)
                    }}
                  >
                    <Play className="w-3 h-3" weight="fill" />
                  </Button>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-sm">{avatar.name}</h4>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary" className="text-xs capitalize">
                      {avatar.style}
                    </Badge>
                    <Badge variant="outline" className="text-xs capitalize">
                      {avatar.tone}
                    </Badge>
                  </div>

                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {avatar.gender}, {avatar.ageRange} • {avatar.ethnicity}
                  </p>
                  
                  <p className="text-xs text-muted-foreground">
                    Best for: {avatar.bestFor.slice(0, 2).join(', ')}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>

      <Dialog open={customizingAvatar !== null} onOpenChange={(open) => !open && setCustomizingAvatar(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <img
                src={customizingAvatar?.thumbnail}
                alt={customizingAvatar?.name}
                className="w-12 h-12 rounded-full bg-muted object-cover"
              />
              Customize {customizingAvatar?.name}
            </DialogTitle>
            <DialogDescription>
              Fine-tune the avatar's performance characteristics
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="voice" className="mt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="voice">Voice</TabsTrigger>
              <TabsTrigger value="appearance">Appearance</TabsTrigger>
              <TabsTrigger value="behavior">Behavior</TabsTrigger>
            </TabsList>

            <TabsContent value="voice" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Voice Pace</Label>
                <Select
                  value={customization.voicePace}
                  onValueChange={(value) => setCustomization({ ...customization, voicePace: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="slow">Slow - Deliberate and clear</SelectItem>
                    <SelectItem value="normal">Normal - Natural conversational</SelectItem>
                    <SelectItem value="fast">Fast - Energetic and dynamic</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Emotion</Label>
                <Select
                  value={customization.emotion}
                  onValueChange={(value) => setCustomization({ ...customization, emotion: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="neutral">Neutral - Professional and balanced</SelectItem>
                    <SelectItem value="happy">Happy - Cheerful and upbeat</SelectItem>
                    <SelectItem value="excited">Excited - High energy and enthusiastic</SelectItem>
                    <SelectItem value="serious">Serious - Focused and authoritative</SelectItem>
                    <SelectItem value="empathetic">Empathetic - Caring and understanding</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p className="text-sm font-medium">Voice Profile</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Type:</span> {customizingAvatar?.voiceType}
                  </div>
                  <div>
                    <span className="text-muted-foreground">Accent:</span> {customizingAvatar?.accentType}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="appearance" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Outfit Style</Label>
                <Select
                  value={customization.outfitStyle}
                  onValueChange={(value) => setCustomization({ ...customization, outfitStyle: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="business">Business - Professional attire</SelectItem>
                    <SelectItem value="casual">Casual - Relaxed everyday wear</SelectItem>
                    <SelectItem value="smart-casual">Smart Casual - Polished but approachable</SelectItem>
                    <SelectItem value="trendy">Trendy - Fashion-forward and stylish</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Background Setting</Label>
                <Select
                  value={customization.backgroundSetting}
                  onValueChange={(value) => setCustomization({ ...customization, backgroundSetting: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="office">Office - Professional workspace</SelectItem>
                    <SelectItem value="home">Home - Comfortable living space</SelectItem>
                    <SelectItem value="studio">Studio - Clean production environment</SelectItem>
                    <SelectItem value="outdoor">Outdoor - Natural setting</SelectItem>
                    <SelectItem value="minimalist">Minimalist - Simple solid background</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            <TabsContent value="behavior" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Gestures</Label>
                <Select
                  value={customization.gestures}
                  onValueChange={(value) => setCustomization({ ...customization, gestures: value as any })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="minimal">Minimal - Subtle, controlled movements</SelectItem>
                    <SelectItem value="moderate">Moderate - Natural conversational gestures</SelectItem>
                    <SelectItem value="expressive">Expressive - Dynamic, engaging movements</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <p className="text-sm font-medium">Avatar Traits</p>
                <div className="flex flex-wrap gap-2">
                  {customizingAvatar?.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="text-xs capitalize">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex gap-3 justify-end mt-4">
            <Button variant="outline" onClick={() => setCustomizingAvatar(null)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmSelection}>
              <Check className="w-4 h-4 mr-2" weight="bold" />
              Confirm Selection
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
