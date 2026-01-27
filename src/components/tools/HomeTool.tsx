import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Navbar } from '@/components/Navbar'
import { DojoTab } from '@/components/DojoTab'
import { ToolName } from '@/lib/types'
import { 
  Sparkle,
  TrendUp,
  Video,
  Image as ImageIcon,
  PlayCircle,
  ChartLineUp,
  Fire,
  Lightning,
  Star,
  ArrowRight,
  Clock,
  Eye,
  GraduationCap
} from '@phosphor-icons/react'
import { toast } from 'sonner'

interface HomeToolProps {
  onNavigate?: (tool: ToolName) => void
  activeTab?: 'overview' | 'dojo'
  onTabChange?: (tab: 'overview' | 'dojo') => void
}

const featuredTemplates = [
  {
    id: '1',
    title: 'Viral Product Showcase',
    category: 'Product',
    views: '2.4M',
    trend: '+124%',
    gradient: 'from-violet-600 via-purple-600 to-pink-600',
    thumbnail: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=400&fit=crop',
    tags: ['Trending', 'AI Generated']
  },
  {
    id: '2',
    title: 'UGC Creator Testimonial',
    category: 'Social Proof',
    views: '1.8M',
    trend: '+98%',
    gradient: 'from-cyan-500 via-blue-600 to-indigo-600',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
    tags: ['Hot', 'UGC']
  },
  {
    id: '3',
    title: 'App Demo Walkthrough',
    category: 'Software',
    views: '1.2M',
    trend: '+76%',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop',
    tags: ['New', 'Tech']
  }
]

const quickStartCards = [
  {
    icon: Video,
    title: 'AI Video Ads',
    description: 'Transform products into video ads instantly',
    color: 'from-orange-500 to-pink-500',
    iconColor: 'text-orange-400'
  },
  {
    icon: ImageIcon,
    title: 'Image Generator',
    description: 'Create high-quality ad visuals with AI',
    color: 'from-blue-500 to-cyan-500',
    iconColor: 'text-blue-400'
  },
  {
    icon: Sparkle,
    title: 'Ad Clone',
    description: 'Recreate viral ads in your brand style',
    color: 'from-purple-500 to-indigo-500',
    iconColor: 'text-purple-400',
    badge: 'BETA'
  },
  {
    icon: PlayCircle,
    title: 'Avatar Videos',
    description: 'AI actors that speak your script',
    color: 'from-emerald-500 to-teal-500',
    iconColor: 'text-emerald-400'
  }
]

const trendingContent = [
  {
    id: '1',
    title: 'Best for Services',
    subtitle: 'Hook your audience instantly',
    thumbnail: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop',
    views: '842K',
    engagement: '12.4%'
  },
  {
    id: '2',
    title: 'Mobile App Showcase',
    subtitle: 'Perfect for SaaS products',
    thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop',
    views: '724K',
    engagement: '10.8%'
  },
  {
    id: '3',
    title: 'Billboards',
    subtitle: 'Eye-catching outdoor scenes',
    thumbnail: 'https://images.unsplash.com/photo-1533022139390-e31c488d69e2?w=400&h=300&fit=crop',
    views: '691K',
    engagement: '9.7%'
  },
  {
    id: '4',
    title: 'Emotional Hooks',
    subtitle: 'Dynamic character reactions',
    thumbnail: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=300&fit=crop',
    views: '638K',
    engagement: '9.2%'
  },
  {
    id: '5',
    title: 'Holding Signs',
    subtitle: 'Fun & shareable templates',
    thumbnail: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop',
    views: '589K',
    engagement: '8.6%'
  }
]

const statsCards = [
  { label: 'Templates', value: '1,200+', icon: Star, color: 'text-yellow-400' },
  { label: 'Active Projects', value: '24', icon: ChartLineUp, color: 'text-green-400' },
  { label: 'Total Views', value: '4.2M', icon: Eye, color: 'text-blue-400' },
  { label: 'Trending Now', value: '156', icon: TrendUp, color: 'text-pink-400' }
]

export function HomeTool({ onNavigate, activeTab = 'overview', onTabChange }: HomeToolProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [contentTab, setContentTab] = useState('trending')

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      toast.success(`Searching for: ${query}`)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar onSearch={handleSearch} />
      
      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
        <div className="border-b border-border bg-card/50 sticky top-16 z-40 backdrop-blur-sm">
          <div className="container mx-auto px-6 max-w-7xl">
            <TabsList className="bg-transparent h-12 w-full justify-start gap-1 rounded-none border-0">
              <TabsTrigger 
                value="overview" 
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-accent rounded-none px-4 gap-2"
              >
                <Sparkle className="w-4 h-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="dojo" 
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-accent rounded-none px-4 gap-2"
              >
                <GraduationCap className="w-4 h-4" />
                Dojo
                <Badge className="bg-accent text-accent-foreground text-[10px] px-1.5">NEW</Badge>
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <TabsContent value="overview" className="mt-0">
          <div className="container mx-auto px-6 py-8 max-w-7xl space-y-10">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent/20 via-purple-500/20 to-pink-500/20 border border-accent/20 p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="bg-accent text-accent-foreground gap-1">
                    <Lightning className="w-3 h-3" weight="fill" />
                    What's New
                  </Badge>
                </div>
                <h1 className="text-4xl font-bold text-foreground mb-3">
                  Welcome back to Creator Studio
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  Your all-in-one platform for creating viral content, managing projects, and growing your brand
                </p>
                <div className="flex gap-3 mt-6">
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                    <Sparkle className="w-4 h-4" weight="fill" />
                    Start Creating
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <TrendUp className="w-4 h-4" />
                    Browse Trends
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {statsCards.map((stat, idx) => {
                const Icon = stat.icon
                return (
                  <Card key={idx} className="p-5 border-border bg-card hover:border-accent/30 transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Icon className={`w-5 h-5 ${stat.color}`} weight="duotone" />
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>

            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    Featured Templates
                    <Fire className="w-6 h-6 text-orange-500" weight="fill" />
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Trending templates with proven performance
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredTemplates.map((template) => (
                  <Card 
                    key={template.id}
                    className="group overflow-hidden border-border bg-card hover:border-accent/50 transition-all duration-300 cursor-pointer"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br ${template.gradient} opacity-60 mix-blend-multiply`} />
                      <img 
                        src={template.thumbnail} 
                        alt={template.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex gap-2">
                        {template.tags.map((tag, idx) => (
                          <Badge key={idx} className="bg-black/60 text-white border-0 backdrop-blur-sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="absolute bottom-3 right-3">
                        <Badge className="bg-white/90 text-foreground border-0 gap-1">
                          <TrendUp className="w-3 h-3 text-green-500" weight="bold" />
                          {template.trend}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-5">
                      <Badge variant="outline" className="mb-3">{template.category}</Badge>
                      <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                        {template.title}
                      </h3>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Eye className="w-4 h-4" />
                          <span>{template.views} views</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Quick Start</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Jump right into creating with AI-powered tools
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickStartCards.map((card, idx) => {
                  const Icon = card.icon
                  return (
                    <Card 
                      key={idx}
                      className="group relative overflow-hidden border-border bg-card hover:border-accent/50 transition-all duration-300 cursor-pointer p-6"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                      <div className="relative z-10">
                        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Icon className={`w-6 h-6 ${card.iconColor}`} weight="duotone" />
                        </div>
                        {card.badge && (
                          <Badge className="absolute top-0 right-0 bg-destructive text-destructive-foreground">
                            {card.badge}
                          </Badge>
                        )}
                        <h3 className="text-base font-bold text-foreground mb-2">
                          {card.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {card.description}
                        </p>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Discover Content</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Explore what's working right now
                  </p>
                </div>
                <div className="flex gap-2 bg-muted p-1 rounded-lg">
                  <Button
                    size="sm"
                    variant={contentTab === 'trending' ? 'default' : 'ghost'}
                    onClick={() => setContentTab('trending')}
                    className="gap-2"
                  >
                    <TrendUp className="w-4 h-4" />
                    Trending
                  </Button>
                  <Button
                    size="sm"
                    variant={contentTab === 'recent' ? 'default' : 'ghost'}
                    onClick={() => setContentTab('recent')}
                    className="gap-2"
                  >
                    <Clock className="w-4 h-4" />
                    Recent
                  </Button>
                  <Button
                    size="sm"
                    variant={contentTab === 'top' ? 'default' : 'ghost'}
                    onClick={() => setContentTab('top')}
                    className="gap-2"
                  >
                    <Star className="w-4 h-4" />
                    Top Rated
                  </Button>
                </div>
              </div>

              {contentTab === 'trending' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {trendingContent.map((content) => (
                    <Card 
                      key={content.id}
                      className="group overflow-hidden border-border bg-card hover:border-accent/50 transition-all duration-300 cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img 
                          src={content.thumbnail} 
                          alt={content.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-2 left-2 right-2">
                          <div className="flex items-center gap-1 text-white text-xs mb-1">
                            <Eye className="w-3 h-3" />
                            <span>{content.views}</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-sm mb-1 text-foreground line-clamp-1">
                          {content.title}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {content.subtitle}
                        </p>
                        <div className="mt-2 flex items-center gap-1">
                          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-accent rounded-full" 
                              style={{ width: content.engagement }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">{content.engagement}</span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}

              {contentTab === 'recent' && (
                <div className="text-center py-12">
                  <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-3" weight="duotone" />
                  <p className="text-muted-foreground">Recent content will appear here</p>
                </div>
              )}

              {contentTab === 'top' && (
                <div className="text-center py-12">
                  <Star className="w-12 h-12 text-muted-foreground mx-auto mb-3" weight="duotone" />
                  <p className="text-muted-foreground">Top rated content will appear here</p>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="dojo" className="mt-0">
          <DojoTab onNavigate={onNavigate} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
