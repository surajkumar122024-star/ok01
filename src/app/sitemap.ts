import { MetadataRoute } from 'next'

const BASE_URL = 'https://oldtools.online'

const tools = [
  'compressor',
  'resizer',
  'jpg-to-png',
  'png-to-jpg',
  'image-to-pdf',
  'webp-converter',
  'image-converter',
  'pdf-to-image',
  'image-cropper',
  'image-to-text',
  'image-watermark',
  'svg-to-png',
  'image-rotate',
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
  'form-upload-checker',
  'signature-resizer',
  'unit-converter',
  'image-collage',
  'video-compressor',
  'mov-to-mp4',
  'video-to-gif',
  'text-to-speech',
  'pdf-compressor',
  'pdf-to-word',
]

const blogPosts = [
  // Existing articles
  'how-to-convert-png-to-jpg',
  'how-to-convert-jpg-to-png',
  'how-to-convert-pdf-to-image',
  'how-to-convert-image-to-pdf',
  'how-to-compress-images',
  'jpg-vs-png-vs-webp',
  'resize-images-for-social-media',
  'how-to-add-watermark-to-image',
  // New articles
  'color-picker-guide-for-designers',
  'how-to-convert-heic-to-jpg',
  'image-cropper-complete-guide',
  'how-to-rotate-images-online',
  'image-size-checker-guide',
  'how-to-merge-pdf-files',
  'how-to-split-pdf-pages',
  'image-resizer-complete-guide',
  'slug-generator-for-seo',
  'how-to-convert-svg-to-png',
  'webp-converter-complete-guide',
  'word-counter-for-writers',
  'youtube-thumbnail-downloader-guide',
  // Newly added guides
  'age-and-date-calculators',
  'free-invoice-for-freelancers',
  'percentage-calculator-guide',
  'aadhaar-card-photo-size-guide',
  'pan-card-photo-size-guide',
  'passport-photo-size-guide',
  'visa-photo-size-guide',
  'exam-photo-size-guide',
  'signature-resizer-guide',
  'image-collage-maker-guide',
  'document-photo-size-guide-india',
  'image-format-converter-guide',
  'qr-code-generator-guide',
  'barcode-generator-guide',
  'how-to-convert-heic-to-pdf',
  'money-calculators-emi-gst-interest',
  // New tool guides (Sept 2026)
  'image-to-text-ocr-guide',
  'how-to-convert-mov-to-mp4',
  'how-to-compress-pdf-files',
  'how-to-convert-pdf-to-word',
  'text-to-speech-guide',
  'how-to-compress-video-files',
  'how-to-convert-video-to-gif',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/tools`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/contact`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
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
