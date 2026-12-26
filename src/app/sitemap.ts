import { MetadataRoute } from 'next'

const BASE_URL = 'https://oldtools.online'

const tools = [
  'compressor',
  'resizer',
  'jpg-to-png',
  'image-to-pdf',
  'webp-converter',
  'image-converter',
  'pdf-to-image',
  'image-to-text',
  'image-watermark',
  'svg-to-png',
  'image-size-checker',
  'heic-to-jpg',
  'color-picker',
  'percentage-calculator',
  'ai-content-detector',
  'age-calculator',
  'date-difference-calculator',
  'emi-calculator',
  'gst-calculator',
  'interest-calculator',
  'invoice-generator',
  'qr-code-generator',
  'barcode-generator',
  'pdf-merge',
  'pdf-split',
  'slug-generator',
  'word-counter',
  'youtube-thumbnail-converter',
  // Document Photo Tools
  'passport-photo',
  'visa-photo',
  'aadhaar-photo',
  'pan-photo',
  'exam-photo',
  'signature-resizer',
  'unit-converter',
  'image-collage',
  'video-compressor',
  'mov-to-mp4',
  'text-to-speech',
  'pdf-compressor',
  'pdf-to-word',
]

const blogPosts = [
  'how-to-compress-images',
  'jpg-vs-png-vs-webp',
  'how-to-convert-heic-to-jpg',
  'how-to-convert-png-to-jpg',
  'how-to-convert-image-to-pdf',
  'how-to-compress-pdf-files',
  'how-to-merge-pdf-files',
  'how-to-convert-pdf-to-word',
  'image-to-text-ocr-guide',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/tools`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/contact`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/cookie-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/disclaimer`, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const toolPages: MetadataRoute.Sitemap = tools.map((slug) => ({
    url: `${BASE_URL}/tools/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.9,
  }))

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticPages, ...toolPages, ...blogPages]
}
