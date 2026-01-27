import { GenerationModel } from './types'

export const VIDEO_MODELS: GenerationModel[] = [
  {
    id: 'veo-3.1',
    name: 'Veo 3.1',
    provider: 'google',
    type: 'video',
    description: "Google's newest video model. Fast and Quality modes with text-to-video generation.",
    features: ['Text-to-video', 'Quality modes', 'Fast generation', 'High fidelity output'],
    qualityTier: 'premium',
    speedTier: 'balanced',
    durationRange: '5-10s',
    resolutionOptions: ['720p', '1080p'],
    specialCapabilities: ['Natural physics', 'Synchronized audio'],
    icon: 'google'
  },
  {
    id: 'sora-2',
    name: 'Sora 2',
    provider: 'openai',
    type: 'video',
    description: "OpenAI's video model with realistic physics and synchronized audio from text prompts.",
    features: ['Realistic physics', 'Audio generation', 'Complex scenes', 'High quality'],
    qualityTier: 'premium',
    speedTier: 'quality',
    durationRange: '5-20s',
    resolutionOptions: ['1080p', '4K'],
    specialCapabilities: ['Physics simulation', 'Audio sync', 'Multi-character'],
    icon: 'openai'
  },
  {
    id: 'kling-v2.6',
    name: 'Kling v2.6',
    provider: 'kling',
    type: 'video',
    description: 'Latest Kling model with enhanced dynamics and aesthetics. Supports image-to-video.',
    features: ['Enhanced dynamics', 'Superior aesthetics', 'Image-to-video', 'Text-to-video'],
    qualityTier: 'premium',
    speedTier: 'balanced',
    durationRange: '5-10s',
    resolutionOptions: ['720p', '1080p'],
    specialCapabilities: ['Image-to-video', 'Motion control'],
    icon: 'kling'
  },
  {
    id: 'kling-v2.6-motion',
    name: 'Kling v2.6 Motion Control',
    provider: 'kling',
    type: 'video',
    description: 'Transfer motion from a reference video onto a character image. Perfect for character animation.',
    features: ['Motion transfer', 'Character animation', 'Reference-based', 'Precise control'],
    qualityTier: 'premium',
    speedTier: 'balanced',
    durationRange: '5-10s',
    resolutionOptions: ['720p', '1080p'],
    specialCapabilities: ['Motion transfer', 'Character control'],
    icon: 'kling'
  },
  {
    id: 'kling-o1',
    name: 'Kling O1',
    provider: 'kling',
    type: 'video',
    description: "Kling's reasoning model for complex prompts. Superior understanding and semantic accuracy.",
    features: ['Complex reasoning', 'Superior understanding', 'Long prompts', 'Semantic accuracy'],
    qualityTier: 'premium',
    speedTier: 'quality',
    durationRange: '5-10s',
    resolutionOptions: ['720p', '1080p'],
    specialCapabilities: ['Complex prompts', 'Multi-step reasoning'],
    icon: 'kling'
  },
  {
    id: 'kling-v2.5-turbo',
    name: 'Kling v2.5 Turbo',
    provider: 'kling',
    type: 'video',
    description: 'Fast Kling model optimized for speed. 5s and 10s durations with multiple quality tiers.',
    features: ['Fast generation', 'Quality tiers', 'Reliable output', 'Cost-effective'],
    qualityTier: 'professional',
    speedTier: 'fast',
    durationRange: '5-10s',
    resolutionOptions: ['720p', '1080p'],
    specialCapabilities: ['Speed optimized', 'Multiple tiers'],
    icon: 'kling'
  },
  {
    id: 'kling-v2.1',
    name: 'Kling v2.1',
    provider: 'kling',
    type: 'video',
    description: 'Stable Kling model with professional and standard quality tiers. Reliable output.',
    features: ['Stable output', 'Professional quality', 'Standard quality', 'Consistent results'],
    qualityTier: 'professional',
    speedTier: 'balanced',
    durationRange: '5-10s',
    resolutionOptions: ['720p', '1080p'],
    specialCapabilities: ['Quality tiers', 'Consistency'],
    icon: 'kling'
  },
  {
    id: 'kling-v2.1-master',
    name: 'Kling v2.1 Master',
    provider: 'kling',
    type: 'video',
    description: 'Premium Kling model for highest quality output. Best for professional productions.',
    features: ['Highest quality', 'Professional grade', 'Superior detail', 'Premium output'],
    qualityTier: 'premium',
    speedTier: 'quality',
    durationRange: '5-10s',
    resolutionOptions: ['1080p', '4K'],
    specialCapabilities: ['Professional grade', 'Maximum detail'],
    icon: 'kling'
  },
  {
    id: 'minimax-hailuo',
    name: 'MiniMax Hailuo',
    provider: 'minimax',
    type: 'video',
    description: 'Flexible video generation with motion control. Customizable duration and aspect ratio.',
    features: ['Motion control', 'Flexible duration', 'Aspect ratio options', 'Customizable'],
    qualityTier: 'professional',
    speedTier: 'balanced',
    durationRange: 'Customizable',
    resolutionOptions: ['Various'],
    specialCapabilities: ['Motion control', 'Aspect ratio control'],
    icon: 'minimax'
  },
  {
    id: 'higgsfield',
    name: 'Higgsfield',
    provider: 'higgsfield',
    type: 'video',
    description: 'Cinematic videos with 50+ camera effects. Dolly shots, zooms, and drone movements.',
    features: ['50+ camera effects', 'Cinematic output', 'Professional movements', 'High quality'],
    qualityTier: 'professional',
    speedTier: 'balanced',
    durationRange: '5-10s',
    resolutionOptions: ['1080p'],
    specialCapabilities: ['Camera control', 'Cinematic effects'],
    icon: 'higgsfield'
  },
  {
    id: 'higgsfield-speak',
    name: 'Higgsfield Speak',
    provider: 'higgsfield',
    type: 'video',
    description: 'Talking avatar videos from images and audio. Natural lip-sync with expressive gestures.',
    features: ['Talking avatars', 'Lip-sync', 'Expressive gestures', 'Audio-to-video'],
    qualityTier: 'professional',
    speedTier: 'fast',
    durationRange: 'Audio length',
    resolutionOptions: ['720p', '1080p'],
    specialCapabilities: ['Lip-sync', 'Avatar animation'],
    icon: 'higgsfield'
  },
  {
    id: 'higgsfield-cinematic',
    name: 'Higgsfield Cinematic Studio Video',
    provider: 'higgsfield',
    type: 'video',
    description: 'Professional cinematic videos with camera movements. AI sound effects included.',
    features: ['Cinematic quality', 'Camera movements', 'Sound effects', 'Professional grade'],
    qualityTier: 'premium',
    speedTier: 'quality',
    durationRange: '5-15s',
    resolutionOptions: ['1080p', '4K'],
    specialCapabilities: ['Sound effects', 'Camera control'],
    icon: 'higgsfield'
  }
]

export const IMAGE_MODELS: GenerationModel[] = [
  {
    id: 'gpt-image-1',
    name: 'GPT Image 1',
    provider: 'openai',
    type: 'image',
    description: "OpenAI's photorealistic model. Excellent text rendering and complex scenes.",
    features: ['Photorealistic', 'Text rendering', 'Complex scenes', 'High quality'],
    qualityTier: 'premium',
    speedTier: 'balanced',
    resolutionOptions: ['1024x1024', '1792x1024', '1024x1792'],
    specialCapabilities: ['Text rendering', 'Complex compositions'],
    icon: 'openai'
  },
  {
    id: 'nano-banana',
    name: 'Nano Banana',
    provider: 'google',
    type: 'image',
    description: "Google's Gemini 2.5 Flash image model. Fast, high-quality image generation.",
    features: ['Fast generation', 'High quality', 'Multiple sizes', 'Reliable output'],
    qualityTier: 'professional',
    speedTier: 'fast',
    resolutionOptions: ['1024x1024', '1536x1536'],
    specialCapabilities: ['Speed', 'Consistency'],
    icon: 'google'
  },
  {
    id: 'nano-banana-pro',
    name: 'Nano Banana Pro',
    provider: 'google',
    type: 'image',
    description: 'Gemini 3 Preview with 1K/2K/4K resolution control. Advanced image quality.',
    features: ['4K resolution', 'Advanced quality', 'Multiple formats', 'Premium output'],
    qualityTier: 'premium',
    speedTier: 'balanced',
    resolutionOptions: ['1024x1024', '2048x2048', '4096x4096'],
    specialCapabilities: ['4K output', 'Resolution control'],
    icon: 'google'
  },
  {
    id: 'higgsfield-cinematic-image',
    name: 'Higgsfield Cinematic Studio Image',
    provider: 'higgsfield',
    type: 'image',
    description: 'Cinematic images with professional camera settings. Adjustable lens, depth, and lighting.',
    features: ['Cinematic quality', 'Lens control', 'Depth adjustment', 'Professional lighting'],
    qualityTier: 'premium',
    speedTier: 'balanced',
    resolutionOptions: ['1024x1024', '1920x1080'],
    specialCapabilities: ['Camera control', 'Lighting control'],
    icon: 'higgsfield'
  },
  {
    id: 'gpt-image-1.5',
    name: 'GPT Image 1.5',
    provider: 'openai',
    type: 'image',
    description: 'Enhanced OpenAI image model with improved quality. Better detail and color accuracy.',
    features: ['Enhanced quality', 'Better details', 'Color accuracy', 'Improved rendering'],
    qualityTier: 'premium',
    speedTier: 'balanced',
    resolutionOptions: ['1024x1024', '1792x1024', '1024x1792'],
    specialCapabilities: ['Detail enhancement', 'Color control'],
    icon: 'openai'
  },
  {
    id: 'flux-2',
    name: 'Flux.2',
    provider: 'black-forest',
    type: 'image',
    description: 'Black Forest Labs image model. Supports 3 modes: Flex, Pro, and Max for different needs.',
    features: ['3 quality modes', 'Flexible output', 'High quality', 'Style variety'],
    qualityTier: 'professional',
    speedTier: 'balanced',
    resolutionOptions: ['1024x1024', '1536x1536'],
    specialCapabilities: ['Mode selection', 'Style control'],
    icon: 'black-forest'
  }
]

export const ALL_MODELS = [...VIDEO_MODELS, ...IMAGE_MODELS]

export function getModelById(id: string): GenerationModel | undefined {
  return ALL_MODELS.find(model => model.id === id)
}

export function getModelsByType(type: 'video' | 'image'): GenerationModel[] {
  return type === 'video' ? VIDEO_MODELS : IMAGE_MODELS
}

export function getModelsByProvider(provider: string): GenerationModel[] {
  return ALL_MODELS.filter(model => model.provider === provider)
}
