import { ProductData, AdCreative, URLtoAdJob } from './types'

export async function scrapeProductURL(url: string): Promise<ProductData> {
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  const prompt = `You are analyzing a product URL to extract marketing information.
  
URL: ${url}

Generate realistic product data based on this URL. Return ONLY valid JSON in this exact format:
{
  "data": {
    "title": "Product Name",
    "description": "Detailed product description",
    "price": "$XX.XX",
    "features": ["feature 1", "feature 2", "feature 3"],
    "benefits": ["benefit 1", "benefit 2", "benefit 3"],
    "targetAudience": "demographic description",
    "painPoints": ["pain point 1", "pain point 2"],
    "usps": ["unique selling point 1", "unique selling point 2"],
    "images": ["image_url_1", "image_url_2"]
  }
}`

  const response = await spark.llm(prompt, 'gpt-4o-mini', true)
  const parsed = JSON.parse(response)
  return parsed.data
}

export async function analyzeForAds(productData: ProductData): Promise<{
  hooks: string[]
  angles: string[]
  targetPersonas: string[]
}> {
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  const prompt = `Analyze this product for ad creation:

Product: ${productData.title}
Description: ${productData.description}
Features: ${productData.features.join(', ')}
Benefits: ${productData.benefits.join(', ')}
Pain Points: ${productData.painPoints.join(', ')}
USPs: ${productData.usps.join(', ')}

Generate 5 compelling ad hooks, 3 marketing angles, and 3 target personas. Return ONLY valid JSON in this exact format:
{
  "analysis": {
    "hooks": ["hook 1", "hook 2", "hook 3", "hook 4", "hook 5"],
    "angles": ["angle 1", "angle 2", "angle 3"],
    "targetPersonas": ["persona 1", "persona 2", "persona 3"]
  }
}`

  const response = await spark.llm(prompt, 'gpt-4o-mini', true)
  const parsed = JSON.parse(response)
  return parsed.analysis
}

export async function generateAdScript(
  productData: ProductData,
  format: AdCreative['format'],
  platform: AdCreative['platform'],
  hook: string
): Promise<{ script: string; cta: string; duration: number }> {
  await new Promise(resolve => setTimeout(resolve, 800))
  
  const platformDurations: Record<AdCreative['platform'], number> = {
    'tiktok': 15,
    'meta': 15,
    'youtube-shorts': 30,
    'instagram-reels': 20
  }
  
  const prompt = `Create a ${format} ad script for ${platform}.

Product: ${productData.title}
Hook: ${hook}
Target Duration: ${platformDurations[platform]} seconds
Format: ${format}

Generate a compelling ad script with a strong CTA. Return ONLY valid JSON in this exact format:
{
  "ad": {
    "script": "Full script text here with timing cues",
    "cta": "Call to action text",
    "duration": ${platformDurations[platform]}
  }
}`

  const response = await spark.llm(prompt, 'gpt-4o-mini', true)
  const parsed = JSON.parse(response)
  return parsed.ad
}

export async function generateMultipleAds(
  productData: ProductData,
  count: number = 15
): Promise<AdCreative[]> {
  const formats: AdCreative['format'][] = ['ugc', 'testimonial', 'demo', 'comparison', 'review']
  const platforms: AdCreative['platform'][] = ['tiktok', 'meta', 'youtube-shorts', 'instagram-reels']
  
  const analysis = await analyzeForAds(productData)
  const creatives: AdCreative[] = []
  
  for (let i = 0; i < count; i++) {
    const format = formats[i % formats.length]
    const platform = platforms[i % platforms.length]
    const hook = analysis.hooks[i % analysis.hooks.length]
    
    const { script, cta, duration } = await generateAdScript(productData, format, platform, hook)
    
    creatives.push({
      id: `ad-${Date.now()}-${i}`,
      format,
      platform,
      script,
      hook,
      cta,
      duration,
      status: 'ready',
      generatedAt: Date.now()
    })
  }
  
  return creatives
}

export async function processURLtoAd(
  url: string,
  jobType: URLtoAdJob['jobType']
): Promise<URLtoAdJob> {
  const job: URLtoAdJob = {
    id: `job-${Date.now()}`,
    url,
    jobType,
    status: 'scraping',
    adCreatives: [],
    createdAt: Date.now()
  }
  
  try {
    const productData = await scrapeProductURL(url)
    job.productData = productData
    job.status = 'analyzing'
    
    job.status = 'generating'
    const creatives = await generateMultipleAds(productData, 15)
    job.adCreatives = creatives
    
    job.status = 'complete'
    job.completedAt = Date.now()
  } catch (error) {
    job.status = 'error'
    job.error = error instanceof Error ? error.message : 'Unknown error occurred'
  }
  
  return job
}
