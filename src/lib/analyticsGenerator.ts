import { PlatformInsights, PerformanceMetrics, UsageTrend, Clone } from './types'

export function generateSamplePlatformInsights(): PlatformInsights {
  return {
    tiktok: {
      videosGenerated: Math.floor(Math.random() * 50) + 20,
      totalViews: Math.floor(Math.random() * 100000) + 50000,
      totalEngagement: Math.floor(Math.random() * 5000) + 2000,
      avgPerformance: Math.random() * 5 + 3,
      contentTypes: {
        'ugc': Math.floor(Math.random() * 20) + 5,
        'testimonial': Math.floor(Math.random() * 15) + 3,
        'demo': Math.floor(Math.random() * 10) + 2
      },
      avgDuration: Math.floor(Math.random() * 30) + 30,
      postingFrequency: Math.random() * 3 + 1,
      bestPerformingVideo: {
        id: 'video-1',
        title: 'Product Demo - Best Practices',
        views: Math.floor(Math.random() * 50000) + 10000,
        engagement: Math.floor(Math.random() * 2000) + 500,
        publishedAt: Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
        duration: 45
      }
    },
    instagram: {
      videosGenerated: Math.floor(Math.random() * 40) + 15,
      totalViews: Math.floor(Math.random() * 80000) + 40000,
      totalEngagement: Math.floor(Math.random() * 4000) + 1500,
      avgPerformance: Math.random() * 4 + 2.5,
      contentTypes: {
        'reel': Math.floor(Math.random() * 15) + 5,
        'story': Math.floor(Math.random() * 12) + 3,
        'carousel': Math.floor(Math.random() * 8) + 2
      },
      avgDuration: Math.floor(Math.random() * 25) + 25,
      postingFrequency: Math.random() * 2.5 + 1,
      bestPerformingVideo: {
        id: 'video-2',
        title: 'Behind the Scenes',
        views: Math.floor(Math.random() * 40000) + 8000,
        engagement: Math.floor(Math.random() * 1500) + 400,
        publishedAt: Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
        duration: 30
      }
    },
    youtube: {
      videosGenerated: Math.floor(Math.random() * 30) + 10,
      totalViews: Math.floor(Math.random() * 150000) + 60000,
      totalEngagement: Math.floor(Math.random() * 6000) + 2500,
      avgPerformance: Math.random() * 6 + 4,
      contentTypes: {
        'short': Math.floor(Math.random() * 12) + 4,
        'tutorial': Math.floor(Math.random() * 10) + 3,
        'vlog': Math.floor(Math.random() * 8) + 2
      },
      avgDuration: Math.floor(Math.random() * 40) + 50,
      postingFrequency: Math.random() * 2 + 0.5,
      bestPerformingVideo: {
        id: 'video-3',
        title: 'Complete Guide Tutorial',
        views: Math.floor(Math.random() * 80000) + 15000,
        engagement: Math.floor(Math.random() * 3000) + 800,
        publishedAt: Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
        duration: 120
      }
    },
    meta: {
      videosGenerated: Math.floor(Math.random() * 35) + 12,
      totalViews: Math.floor(Math.random() * 70000) + 35000,
      totalEngagement: Math.floor(Math.random() * 3500) + 1200,
      avgPerformance: Math.random() * 3.5 + 2,
      contentTypes: {
        'ad': Math.floor(Math.random() * 15) + 5,
        'organic': Math.floor(Math.random() * 10) + 4,
        'story-ad': Math.floor(Math.random() * 8) + 3
      },
      avgDuration: Math.floor(Math.random() * 20) + 20,
      postingFrequency: Math.random() * 3 + 1.5,
      bestPerformingVideo: {
        id: 'video-4',
        title: 'Product Launch Ad',
        views: Math.floor(Math.random() * 35000) + 7000,
        engagement: Math.floor(Math.random() * 1200) + 350,
        publishedAt: Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
        duration: 30
      }
    },
    twitter: {
      videosGenerated: Math.floor(Math.random() * 25) + 8,
      totalViews: Math.floor(Math.random() * 50000) + 25000,
      totalEngagement: Math.floor(Math.random() * 2500) + 800,
      avgPerformance: Math.random() * 3 + 1.5,
      contentTypes: {
        'clip': Math.floor(Math.random() * 10) + 3,
        'thread-video': Math.floor(Math.random() * 8) + 2,
        'announcement': Math.floor(Math.random() * 6) + 2
      },
      avgDuration: Math.floor(Math.random() * 15) + 15,
      postingFrequency: Math.random() * 2 + 1,
      bestPerformingVideo: {
        id: 'video-5',
        title: 'Quick Tip',
        views: Math.floor(Math.random() * 25000) + 5000,
        engagement: Math.floor(Math.random() * 1000) + 250,
        publishedAt: Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
        duration: 20
      }
    }
  }
}

export function generatePerformanceMetrics(platformInsights: PlatformInsights): PerformanceMetrics {
  const totalViews = Object.values(platformInsights).reduce((sum, p) => sum + p.totalViews, 0)
  const totalEngagement = Object.values(platformInsights).reduce((sum, p) => sum + p.totalEngagement, 0)
  
  const platformPerformances = Object.entries(platformInsights).map(([name, metrics]) => ({
    name,
    performance: metrics.totalViews
  }))
  
  const bestPlatform = platformPerformances.reduce((best, current) => 
    current.performance > best.performance ? current : best
  ).name

  return {
    totalViews,
    totalEngagement,
    avgEngagementRate: totalViews > 0 ? (totalEngagement / totalViews) * 100 : 0,
    bestPerformingPlatform: bestPlatform,
    peakUsageDay: 'Monday',
    contentVelocity: Math.random() * 10 + 5,
    qualityScore: Math.floor(Math.random() * 20) + 80
  }
}

export function generateUsageTrends(days: number = 30): UsageTrend[] {
  const trends: UsageTrend[] = []
  const now = Date.now()
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now - (i * 24 * 60 * 60 * 1000))
    const dateStr = date.toISOString().split('T')[0]
    const videosGenerated = Math.floor(Math.random() * 15)
    
    trends.push({
      date: dateStr,
      videosGenerated,
      platforms: {
        tiktok: Math.floor(Math.random() * videosGenerated * 0.4),
        instagram: Math.floor(Math.random() * videosGenerated * 0.3),
        youtube: Math.floor(Math.random() * videosGenerated * 0.2),
        meta: Math.floor(Math.random() * videosGenerated * 0.1)
      },
      totalDuration: videosGenerated * (Math.random() * 30 + 30)
    })
  }
  
  return trends
}

export function generateSampleClones(count: number = 2): Clone[] {
  const clones: Clone[] = []
  const cloneNames = ['Professional Clone', 'Casual Clone', 'Expert Clone', 'Influencer Clone']
  const descriptions = [
    'Perfect for business and professional content',
    'Great for lifestyle and casual videos',
    'Ideal for educational and tutorial content',
    'Best for product reviews and recommendations'
  ]

  for (let i = 0; i < count; i++) {
    const platformInsights = generateSamplePlatformInsights()
    const performanceMetrics = generatePerformanceMetrics(platformInsights)
    const totalVideos = Math.floor(Math.random() * 100) + 50
    
    const clone: Clone = {
      id: `sample-clone-${i + 1}`,
      name: cloneNames[i] || `Clone ${i + 1}`,
      description: descriptions[i],
      status: 'active',
      trainingData: {
        videos: [],
        voiceSamples: [],
        totalVideoDuration: Math.floor(Math.random() * 1800) + 600,
        totalVoiceDuration: Math.floor(Math.random() * 1800) + 600
      },
      verification: {
        livenessCheck: true,
        consentSigned: true,
        ageVerified: true,
        verifiedAt: Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000,
        status: 'verified'
      },
      trainingProgress: {
        visualModel: 100,
        voiceModel: 100,
        qualityValidation: 100,
        overall: 100
      },
      trainingStartedAt: Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000,
      trainingCompletedAt: Date.now() - Math.random() * 85 * 24 * 60 * 60 * 1000,
      approvedAt: Date.now() - Math.random() * 84 * 24 * 60 * 60 * 1000,
      version: 1,
      isLicensable: Math.random() > 0.5,
      licensingTerms: Math.random() > 0.5 ? {
        isAvailable: true,
        pricePerUse: Math.floor(Math.random() * 500) + 100,
        pricePerMonth: Math.floor(Math.random() * 5000) + 1000,
        allowedUseCases: ['Commercial ads', 'Social media', 'Educational content'],
        restrictedUseCases: ['Political content', 'Adult content'],
        approvalRequired: true
      } : undefined,
      analytics: {
        totalVideosGenerated: totalVideos,
        totalDuration: totalVideos * (Math.random() * 60 + 30),
        platformBreakdown: {
          tiktok: platformInsights.tiktok.videosGenerated,
          instagram: platformInsights.instagram.videosGenerated,
          youtube: platformInsights.youtube.videosGenerated,
          meta: platformInsights.meta.videosGenerated,
          twitter: platformInsights.twitter.videosGenerated
        },
        licensingRevenue: Math.floor(Math.random() * 50000) + 5000,
        activeContracts: Math.floor(Math.random() * 8) + 1,
        platformInsights,
        performanceMetrics,
        usageTrends: generateUsageTrends(30)
      },
      createdAt: Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000,
      updatedAt: Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
    }
    
    clones.push(clone)
  }

  return clones
}
