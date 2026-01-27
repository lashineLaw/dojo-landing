import { useState } from 'react'
import { CommunityPost } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Heart, ChatCircle } from '@phosphor-icons/react'

export function CommunityTool() {
  const [activeTab, setActiveTab] = useState('all')

  const mockPosts: CommunityPost[] = [
    { id: '1', platform: 'youtube', author: 'Sarah Johnson', content: 'Love your recent video on productivity! Really helped me organize my workflow.', timestamp: Date.now() - 3600000, engagement: 45 },
    { id: '2', platform: 'tiktok', author: 'Mike Chen', content: 'This is exactly what I needed! Can you make more content like this?', timestamp: Date.now() - 7200000, engagement: 128 },
    { id: '3', platform: 'instagram', author: 'Emma Wilson', content: 'Your storytelling is incredible! Keep up the amazing work 🔥', timestamp: Date.now() - 10800000, engagement: 89 },
    { id: '4', platform: 'youtube', author: 'Alex Rivera', content: 'Question: What camera do you use? The quality is amazing!', timestamp: Date.now() - 14400000, engagement: 23 },
    { id: '5', platform: 'tiktok', author: 'Jamie Lee', content: 'Been following you for months, your content just keeps getting better!', timestamp: Date.now() - 18000000, engagement: 201 },
    { id: '6', platform: 'instagram', author: 'Chris Taylor', content: 'This changed my perspective on content creation. Thank you!', timestamp: Date.now() - 21600000, engagement: 67 },
  ]

  const getPlatformColor = (platform: CommunityPost['platform']) => {
    switch (platform) {
      case 'youtube': return 'bg-red-500/20 text-red-400'
      case 'tiktok': return 'bg-gray-500/20 text-gray-400'
      case 'instagram': return 'bg-pink-500/20 text-pink-400'
      default: return 'bg-accent/20 text-accent'
    }
  }

  const getTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000)
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  const filteredPosts = activeTab === 'all' 
    ? mockPosts 
    : mockPosts.filter(p => p.platform === activeTab)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Community</h2>
        <p className="text-muted-foreground text-sm">
          Stay connected with your audience across all platforms
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Platforms</TabsTrigger>
          <TabsTrigger value="youtube">YouTube</TabsTrigger>
          <TabsTrigger value="tiktok">TikTok</TabsTrigger>
          <TabsTrigger value="instagram">Instagram</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="hover:border-accent/50 transition-all">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarFallback>{post.author[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-sm">{post.author}</CardTitle>
                          <Badge className={getPlatformColor(post.platform)} variant="outline">
                            {post.platform}
                          </Badge>
                        </div>
                        <CardDescription className="text-xs">
                          {getTimeAgo(post.timestamp)}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-3">{post.content}</p>
                    <div className="flex items-center gap-4 text-muted-foreground text-xs">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span>{post.engagement}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <ChatCircle className="w-4 h-4" />
                        <span>Reply</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>

      {filteredPosts.length === 0 && (
        <Card className="p-12 text-center">
          <CardDescription>
            No community posts to display.
          </CardDescription>
        </Card>
      )}
    </div>
  )
}
