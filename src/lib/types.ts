export type ToolName = 'home' | 'search' | 'projects' | 'generate' | 'music' | 'smart-assets' | 'products' | 'script' | 'storyboard' | 'timeline' | 'brand-connect' | 'community' | 'attribution' | 'research' | 'clone'

export interface Script {
  id: string
  title: string
  content: string
  hook?: string
  cta?: string
  status: 'draft' | 'ready' | 'published'
  createdAt: number
  updatedAt: number
  tiktokResearch?: TikTokVideo[]
}

export interface TikTokVideo {
  id: string
  title: string
  transcript?: string
  summary?: string
  url?: string
  addedAt: number
}

export interface StoryboardScene {
  id: string
  sceneNumber: number
  description: string
  shotType: string
  duration?: number
  notes?: string
  visualRef?: string
}

export interface Storyboard {
  id: string
  title: string
  scriptId?: string
  scenes: StoryboardScene[]
  createdAt: number
  updatedAt: number
}

export interface EditingProject {
  id: string
  title: string
  status: 'not-started' | 'in-progress' | 'review' | 'complete'
  scriptId?: string
  storyboardId?: string
  assets: string[]
  revisionNotes: RevisionNote[]
  createdAt: number
  updatedAt: number
}

export interface RevisionNote {
  id: string
  content: string
  timestamp: number
  resolved: boolean
}

export interface MusicTrack {
  id: string
  title: string
  artist: string
  genre: string
  mood: string
  duration: number
  licensingType: 'free' | 'attribution' | 'paid'
  previewUrl?: string
  isFavorite?: boolean
}

export interface BrandPartnership {
  id: string
  brandName: string
  status: 'opportunity' | 'applied' | 'negotiating' | 'active' | 'completed'
  dealValue?: number
  description: string
  requirements: string[]
  deliverables: string[]
  deadline?: number
  createdAt: number
}

export interface CommunityPost {
  id: string
  platform: 'youtube' | 'tiktok' | 'instagram'
  author: string
  authorAvatar?: string
  content: string
  timestamp: number
  engagement: number
}

export interface RevenueData {
  platform: 'youtube' | 'tiktok' | 'instagram'
  amount: number
  period: string
  growth: number
}

export interface AttributionData {
  totalRevenue: number
  revenueByPlatform: RevenueData[]
  monthlyTrend: { month: string; revenue: number }[]
  topContent: { title: string; revenue: number; platform: string }[]
}

export interface ProductData {
  title: string
  description: string
  price?: string
  features: string[]
  benefits: string[]
  targetAudience: string
  painPoints: string[]
  usps: string[]
  images: string[]
}

export interface AdCreative {
  id: string
  format: 'ugc' | 'testimonial' | 'demo' | 'comparison' | 'review' | 'landing-page'
  platform: 'tiktok' | 'meta' | 'youtube-shorts' | 'instagram-reels'
  script: string
  hook: string
  cta: string
  avatar?: string
  avatarCustomization?: AvatarCustomization
  duration: number
  status: 'generating' | 'ready' | 'deployed'
  generatedAt: number
}

export interface URLtoAdJob {
  id: string
  url: string
  jobType: 'product-url' | 'competitor' | 'reviews' | 'landing-page'
  status: 'scraping' | 'analyzing' | 'generating' | 'complete' | 'error'
  productData?: ProductData
  adCreatives: AdCreative[]
  createdAt: number
  completedAt?: number
  error?: string
}

export interface AIAvatar {
  id: string
  name: string
  thumbnail: string
  gender: 'male' | 'female' | 'non-binary'
  ageRange: '18-25' | '26-35' | '36-45' | '46-55' | '55+'
  ethnicity: string
  style: 'professional' | 'casual' | 'energetic' | 'authentic' | 'authoritative' | 'friendly'
  tone: 'warm' | 'confident' | 'enthusiastic' | 'calm' | 'persuasive' | 'trustworthy'
  voiceType: 'high' | 'medium' | 'low' | 'deep'
  accentType: 'american' | 'british' | 'neutral' | 'southern' | 'australian'
  bestFor: string[]
  tags: string[]
  isFavorite?: boolean
}

export interface AvatarCustomization {
  avatarId: string
  voicePace: 'slow' | 'normal' | 'fast'
  emotion: 'neutral' | 'happy' | 'excited' | 'serious' | 'empathetic'
  outfitStyle: 'business' | 'casual' | 'smart-casual' | 'trendy'
  backgroundSetting: 'office' | 'home' | 'studio' | 'outdoor' | 'minimalist'
  gestures: 'minimal' | 'moderate' | 'expressive'
}

export interface AvatarRecommendation {
  avatar: AIAvatar
  score: number
  reason: string
  matchFactors: {
    productType: number
    targetAudience: number
    adFormat: number
    platform: number
  }
}

export interface GenerationModel {
  id: string
  name: string
  provider: 'google' | 'openai' | 'kling' | 'minimax' | 'higgsfield' | 'black-forest'
  type: 'video' | 'image'
  description: string
  features: string[]
  qualityTier: 'standard' | 'professional' | 'premium'
  speedTier: 'fast' | 'balanced' | 'quality'
  durationRange?: string
  resolutionOptions?: string[]
  specialCapabilities?: string[]
  icon?: string
}

export interface ManualGenerationJob {
  id: string
  prompt: string
  model: GenerationModel
  avatar?: AIAvatar
  avatarCustomization?: AvatarCustomization
  status: 'pending' | 'processing' | 'complete' | 'error'
  output?: string
  createdAt: number
  completedAt?: number
  error?: string
}

export interface CloneTrainingData {
  videos: TrainingVideo[]
  voiceSamples: VoiceSample[]
  totalVideoDuration: number
  totalVoiceDuration: number
}

export interface TrainingVideo {
  id: string
  fileName: string
  duration: number
  size: number
  uploadedAt: number
  status: 'uploading' | 'processing' | 'ready' | 'error'
  thumbnail?: string
  error?: string
}

export interface VoiceSample {
  id: string
  fileName: string
  duration: number
  size: number
  uploadedAt: number
  status: 'uploading' | 'processing' | 'ready' | 'error'
  waveformData?: number[]
  error?: string
}

export interface IdentityVerification {
  idDocument?: string
  livenessCheck: boolean
  consentSigned: boolean
  ageVerified: boolean
  verifiedAt?: number
  status: 'pending' | 'verified' | 'rejected'
}

export interface Clone {
  id: string
  name: string
  description?: string
  status: 'training' | 'reviewing' | 'active' | 'paused' | 'archived'
  trainingData: CloneTrainingData
  verification: IdentityVerification
  trainingProgress: {
    visualModel: number
    voiceModel: number
    qualityValidation: number
    overall: number
  }
  trainingStartedAt?: number
  trainingCompletedAt?: number
  demoVideoUrl?: string
  approvedAt?: number
  thumbnail?: string
  version: number
  isLicensable: boolean
  licensingTerms?: LicensingTerms
  analytics: CloneAnalytics
  createdAt: number
  updatedAt: number
}

export interface LicensingTerms {
  isAvailable: boolean
  pricePerUse?: number
  pricePerMonth?: number
  allowedUseCases: string[]
  restrictedUseCases: string[]
  approvalRequired: boolean
}

export interface CloneAnalytics {
  totalVideosGenerated: number
  totalDuration: number
  platformBreakdown: Record<string, number>
  licensingRevenue: number
  activeContracts: number
  platformInsights?: PlatformInsights
  usageTrends?: UsageTrend[]
  performanceMetrics?: PerformanceMetrics
}

export interface PlatformInsights {
  tiktok: PlatformMetrics
  instagram: PlatformMetrics
  youtube: PlatformMetrics
  meta: PlatformMetrics
  twitter: PlatformMetrics
}

export interface PlatformMetrics {
  videosGenerated: number
  totalViews: number
  totalEngagement: number
  avgPerformance: number
  bestPerformingVideo?: VideoPerformance
  contentTypes: Record<string, number>
  avgDuration: number
  postingFrequency: number
}

export interface VideoPerformance {
  id: string
  title: string
  views: number
  engagement: number
  publishedAt: number
  duration: number
}

export interface UsageTrend {
  date: string
  videosGenerated: number
  platforms: Record<string, number>
  totalDuration: number
}

export interface PerformanceMetrics {
  totalViews: number
  totalEngagement: number
  avgEngagementRate: number
  bestPerformingPlatform: string
  peakUsageDay: string
  contentVelocity: number
  qualityScore: number
}

export interface CloneGenerationJob {
  id: string
  cloneId: string
  generationType: 'script' | 'prompt' | 'template' | 'batch'
  script?: string
  prompt?: string
  templateId?: string
  batchData?: Array<{ id: string; script: string }>
  status: 'pending' | 'processing' | 'complete' | 'error'
  output?: string[]
  videoUrls?: string[]
  createdAt: number
  completedAt?: number
  error?: string
}

export interface CloneLicenseContract {
  id: string
  cloneId: string
  brandName: string
  contactEmail: string
  usageType: 'per-use' | 'monthly' | 'custom'
  startDate: number
  endDate?: number
  totalValue: number
  videosGenerated: number
  status: 'pending' | 'active' | 'expired' | 'cancelled'
  termsAccepted: boolean
  createdAt: number
}
