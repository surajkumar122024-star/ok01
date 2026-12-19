import { TOOL_COUNT_LABEL } from '@/lib/tool-count';
import Link from 'next/link';
import { Metadata } from 'next';
import { 
  ArrowRight, 
  ArrowLeftRight,
  RotateCcw, 
  Maximize, 
  Image as ImageIcon,
  Zap,
  FileImage,
  Ruler,
  LayoutGrid,
  Video,
  FileVideo,
  Film,
  Fingerprint,
  Clock,
  Hash,
  Type,
  Volume2,
  Code2,
  FileArchive,
  FileType2
} from 'lucide-react';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { MobileToolSearch } from '@/components/MobileToolSearch';

export const metadata: Metadata = {
  title: `All Tools — ${TOOL_COUNT_LABEL} Free Image, Video, PDF, Text & Document Tools`,
  description: `Browse all ${TOOL_COUNT_LABEL} free tools on OLD TOOLS — image compression, resizing, format conversion, PDF tools, text utilities, calculators, and document photo makers. See each tool page for supported formats and file-handling details.`,
  alternates: { canonical: '/tools' },
  openGraph: {
    title: 'All Tools — OLD TOOLS',
    description: `Browse free browser-based tools for images, videos, PDFs, text, documents, calculators, and everyday tasks.`,
    type: 'website',
    url: 'https://oldtools.online/tools',
  },
};

const tools = [
{
    name: "Image Compressor",
    slug: "compressor",
  category: "image-tools",
    description: "Reduce file size while keeping high quality. Supports JPEG and PNG.",
    icon: RotateCcw,
    color: "bg-blue-500"
  },
  {
    name: "Image Resizer",
    slug: "resizer",
  category: "image-tools",
    description: "Change dimensions with pixel-perfect accuracy. Maintain or change aspect ratios.",
    icon: Maximize,
    color: "bg-cyan-500"
  },
  {
    name: "JPG to PNG",
    slug: "jpg-to-png",
  category: "format-converters",
    description: "Convert JPEGs to lossless PNG format instantly in your browser.",
    icon: ImageIcon,
    color: "bg-indigo-500"
  },
  {
    name: "PNG to JPG",
    slug: "png-to-jpg",
  category: "format-converters",
    description: "Fast conversion from PNG to high-quality JPG with size optimization.",
    icon: ImageIcon,
    color: "bg-sky-500"
  }
  ,
{
  name: "Image to PDF",
  slug: "image-to-pdf",
  category: "pdf-utilities",
  description: "Convert multiple images to a single PDF file instantly in your browser.",
  icon: FileImage,
  color: "bg-red-500"
},
{
  name: "WebP Converter",
  slug: "webp-converter",
  category: "format-converters",
  description: "Convert JPG & PNG to WebP for faster web performance.",
  icon: FileImage,
  color: "bg-emerald-500"
},
  {
  name: "PDF to Image",
  slug: "pdf-to-image",
  category: "pdf-utilities",
  description: "Convert each PDF page to high-quality PNG images instantly.",
  icon: FileImage,
  color: "bg-orange-500"
},
  {
  name: "Image Cropper",
  slug: "image-cropper",
  category: "image-tools",
  description: "Crop images with precision, free & private.",
  icon: FileImage,
  color: "bg-violet-500"
},
{
  name: "Image to Text (OCR)",
  slug: "image-to-text",
  category: "image-tools",
  description: "Extract text from any image or screenshot instantly. 100+ languages.",
  icon: FileImage,
  color: "bg-cyan-700"
},
  {
  name: "Image Watermark",
  slug: "image-watermark",
  category: "image-tools",
  description: "Add text or logo watermarks to images, free & private.",
  icon: FileImage,
  color: "bg-pink-500"
},
  {
  name: "SVG to PNG",
  slug: "svg-to-png",
  category: "format-converters",
  description: "Convert SVG files to high-quality PNG instantly.",
  icon: FileImage,
  color: "bg-blue-400"
},
  {
  name: "Image Format Converter",
  slug: "image-converter",
  category: "format-converters",
  description: "Convert between JPG, PNG, WebP, GIF, BMP, and ICO — all in one tool.",
  icon: ArrowLeftRight,
  color: "bg-violet-500"
},
  {
  name: "Image Rotate & Flip",
  slug: "image-rotate",
  category: "image-tools",
  description: "Rotate or flip images instantly, free & private.",
  icon: RotateCcw,
  color: "bg-teal-500"
},
  {
  name: "HEIC to JPG",
  slug: "heic-to-jpg",
  category: "format-converters",
  description: "Convert iPhone HEIC photos to JPG instantly.",
  icon: FileImage,
  color: "bg-yellow-500"
},
  {
  name: "Color Picker",
  slug: "color-picker",
  category: "image-tools",
  description: "Pick colors from any image. Get HEX, RGB & HSL values.",
  icon: FileImage,
  color: "bg-rose-500"
},
  {
  name: "YouTube Thumbnail Converter",
  slug: "youtube-thumbnail-converter",
  category: "format-converters",
  description: "Convert and center-crop any image into a perfect 16:9 ratio (1280x720) for YouTube.",
  icon: FileImage,
  color: "bg-red-500"
},
 {
  name: "Word Counter",
  slug: "word-counter",
  category: "text-tools",
  description: "Count words, characters, sentences & reading time instantly. Free & private.",
  icon: FileImage,
  color: "bg-slate-500"
},
  {
  name: "Case Converter",
  slug: "case-converter",
  category: "text-tools",
  description: "Convert text to UPPER, lower, Title, camelCase, snake_case & more.",
  icon: FileImage,
  color: "bg-indigo-500"
},
  {
  name: "Slug Generator",
  slug: "slug-generator",
  category: "text-tools",
  description: "Convert any text into a clean URL-friendly slug instantly.",
  icon: FileImage,
  color: "bg-green-600"
},
{
  name: "Password Generator",
  slug: "password-generator",
  category: "developer-tools",
  description: "Generate strong, secure passwords instantly. Nothing stored.",
  icon: FileImage,
  color: "bg-purple-600"
},
{
  name: "Percentage Calculator",
  slug: "percentage-calculator",
  category: "calculators",
  description: "Calculate percentages, increases, decreases, and discounts instantly.",
  icon: FileImage,
  color: "bg-emerald-600"
},
{
  name: "AI Content Detector",
  slug: "ai-content-detector",
  category: "text-tools",
  description: "Check text for common signs of AI-generated writing. Free, instant.",
  icon: FileImage,
  color: "bg-violet-600"
},
{
  name: "Age Calculator",
  slug: "age-calculator",
  category: "calculators",
  description: "Calculate exact age in years, months, and days from a date of birth.",
  icon: FileImage,
  color: "bg-rose-600"
},
{
  name: "Date Difference Calculator",
  slug: "date-difference-calculator",
  category: "calculators",
  description: "Find the exact number of days, weeks, months, and years between two dates.",
  icon: FileImage,
  color: "bg-pink-600"
},
{
  name: "EMI Calculator",
  slug: "emi-calculator",
  category: "calculators",
  description: "Calculate monthly EMI for a home, car, or personal loan instantly.",
  icon: FileImage,
  color: "bg-amber-700"
},
{
  name: "GST Calculator",
  slug: "gst-calculator",
  category: "calculators",
  description: "Add or remove GST from any amount, with CGST/SGST breakdown.",
  icon: FileImage,
  color: "bg-lime-700"
},
{
  name: "Interest Calculator",
  slug: "interest-calculator",
  category: "calculators",
  description: "Calculate simple or compound interest on savings or a loan.",
  icon: FileImage,
  color: "bg-yellow-700"
},
{
  name: "Invoice Generator",
  slug: "invoice-generator",
  category: "developer-tools",
  description: "Create a professional invoice with line items and tax, download as PDF.",
  icon: FileImage,
  color: "bg-violet-700"
},
{
  name: "QR Code Generator",
  slug: "qr-code-generator",
  category: "developer-tools",
  description: "Create a QR code for a URL, text, Wi-Fi, or contact card. Free, instant.",
  icon: FileImage,
  color: "bg-indigo-600"
},
{
  name: "Barcode Generator",
  slug: "barcode-generator",
  category: "developer-tools",
  description: "Generate a scannable barcode — CODE128, EAN-13, UPC, and more. Free, instant.",
  icon: FileImage,
  color: "bg-slate-600"
},
  {
  name: "Text Repeater",
  slug: "text-repeater",
  category: "text-tools",
  description: "Repeat any text any number of times with custom separators.",
  icon: FileImage,
  color: "bg-teal-600"
},
  {
  name: "Character Counter",
  slug: "character-counter",
  category: "text-tools",
  description: "Count characters, words & check Twitter, Instagram, LinkedIn limits.",
  icon: FileImage,
  color: "bg-blue-600"
},
{
  name: "Base64 Encoder/Decoder",
  slug: "base64",
  category: "developer-tools",
  description: "Encode or decode Base64 strings instantly. Free & private.",
  icon: FileImage,
  color: "bg-amber-600"
},
{
  name: "URL Encoder/Decoder",
  slug: "url-encoder",
  category: "developer-tools",
  description: "Encode or decode URLs instantly. Free & private.",
  icon: FileImage,
  color: "bg-cyan-600"
},
 {
  name: "JSON Formatter",
  slug: "json-formatter",
  category: "developer-tools",
  description: "Format, validate & minify JSON instantly. Free & private.",
  icon: FileImage,
  color: "bg-yellow-500"
},
  {
  name: "PDF Split",
  slug: "pdf-split",
  category: "pdf-utilities",
  description: "Extract specific pages from any PDF instantly. Free & private.",
  icon: FileImage,
  color: "bg-yellow-600"
},
  {
  name: "PDF Merge",
  slug: "pdf-merge",
  category: "pdf-utilities",
  description: "Combine multiple PDFs into one file. Reorder pages freely.",
  icon: FileImage,
  color: "bg-orange-600"
},
{
  name: "Image Size Checker",
  slug: "image-size-checker",
  category: "image-tools",
  description: "Check image dimensions, file size, aspect ratio & social media fit.",
  icon: FileImage,
  color: "bg-rose-500"
},
  {
  name: "Passport Photo Maker",
  slug: "passport-photo",
  category: "document-photos",
  description: "Create a passport-size (35×45mm) photo instantly. Free & private.",
  icon: FileImage,
  color: "bg-fuchsia-500"
},
  {
  name: "Visa Photo Maker",
  slug: "visa-photo",
  category: "document-photos",
  description: "Create a 2x2 inch (51x51mm) visa photo instantly. Free & private.",
  icon: FileImage,
  color: "bg-cyan-600"
},
  {
  name: "Aadhaar Photo Help + 35×45 mm Maker",
  slug: "aadhaar-photo",
  category: "document-photos",
  description: "How the Aadhaar photo update works, plus a free 35×45 mm photo maker. Private.",
  icon: FileImage,
  color: "bg-teal-600"
},
  {
  name: "PAN Card Photo Maker",
  slug: "pan-photo",
  category: "document-photos",
  description: "Create a 2.5cm x 3.5cm PAN card photo instantly. Free & private.",
  icon: FileImage,
  color: "bg-amber-600"
},
  {
  name: "Exam Photo Resizer",
  slug: "exam-photo",
  category: "document-photos",
  description: "Resize photo, signature, thumb and declaration to IBPS and SSC limits. Free & private.",
  icon: FileImage,
  color: "bg-indigo-600"
},
{
  name: "Indian Form Upload Checker",
  slug: "form-upload-checker",
  category: "document-photos",
  description: "Check and prepare application photo and signature by dimensions, file size and format.",
  icon: FileImage,
  color: "bg-violet-600"
},
  {
  name: "Signature Resizer",
  slug: "signature-resizer",
  category: "document-photos",
  description: "Resize signature to 140x60px for exam and application forms. Free & private.",
  icon: FileImage,
  color: "bg-slate-600"
},
  {
    name: "Unit Converter",
    slug: "unit-converter",
  category: "calculators",
    description: "Convert length, weight, temperature, area, volume, speed and more instantly. Free & private.",
    icon: Ruler,
    color: "bg-cyan-600"
  },
  {
    name: "Image Collage Maker",
    slug: "image-collage",
  category: "image-tools",
    description: "Combine multiple photos into one grid collage. Bulk upload, custom layout. Free & private.",
    icon: LayoutGrid,
    color: "bg-fuchsia-600"
  },
  {
    name: "Video Compressor",
    slug: "video-compressor",
  category: "video-tools",
    description: "Shrink MP4, MOV, WebM and MKV files right in your browser. No upload, no waiting room.",
    icon: Video,
    color: "bg-rose-600"
  },
  {
    name: "MOV to MP4 Converter",
    slug: "mov-to-mp4",
  category: "video-tools",
    description: "Convert iPhone/QuickTime MOV videos to universally-playable MP4. Free & private.",
    icon: FileVideo,
    color: "bg-pink-600"
  },
  {
    name: "Video to GIF Converter",
    slug: "video-to-gif",
  category: "video-tools",
    description: "Trim a clip and turn it into a high-quality animated GIF. Free & private.",
    icon: Film,
    color: "bg-violet-600"
  },
  {
    name: "UUID Generator",
    slug: "uuid-generator",
  category: "developer-tools",
    description: "Generate random UUID v4 values, bulk up to 50 at once. Free & private.",
    icon: Fingerprint,
    color: "bg-sky-600"
  },
  {
    name: "Timestamp Converter",
    slug: "timestamp-converter",
  category: "developer-tools",
    description: "Convert Unix timestamps to dates and back, instantly. Free & private.",
    icon: Clock,
    color: "bg-amber-600"
  },
  {
    name: "Hash Generator",
    slug: "hash-generator",
  category: "developer-tools",
    description: "Generate SHA-1, SHA-256, SHA-384 & SHA-512 hashes from text or files.",
    icon: Hash,
    color: "bg-emerald-600"
  },
  {
    name: "Lorem Ipsum Generator",
    slug: "lorem-ipsum-generator",
  category: "text-tools",
    description: "Generate placeholder text by words, sentences, or paragraphs.",
    icon: Type,
    color: "bg-indigo-600"
  },
  {
    name: "Text to Speech",
    slug: "text-to-speech",
  category: "text-tools",
    description: "Read any text aloud using your browser's built-in voices. Free & private.",
    icon: Volume2,
    color: "bg-rose-600"
  },
  {
    name: "Image to Base64",
    slug: "image-to-base64",
  category: "developer-tools",
    description: "Convert images to Base64 for CSS/HTML, or decode back to an image.",
    icon: Code2,
    color: "bg-teal-600"
  },
  {
    name: "PDF Compressor",
    slug: "pdf-compressor",
  category: "pdf-utilities",
    description: "Shrink PDF file size right in your browser. Best for scanned/image-heavy PDFs.",
    icon: FileArchive,
    color: "bg-orange-600"
  },
  {
    name: "PDF to Word",
    slug: "pdf-to-word",
  category: "pdf-utilities",
    description: "Extract text from a PDF into an editable Word (.docx) document.",
    icon: FileType2,
    color: "bg-blue-700"
  },
];

const categoryInfo: Record<string, { title: string; description: string }> = {
  'image-tools': { title: 'Image Tools', description: 'Compress, resize, crop, rotate, watermark, and pick colors from any photo.' },
  'format-converters': { title: 'Format Converters', description: 'Move between JPG, PNG, WebP, HEIC, and SVG without losing quality.' },
  'video-tools': { title: 'Video Tools', description: 'Compress, convert, and turn videos into GIFs — right in your browser.' },
  'pdf-utilities': { title: 'PDF Utilities', description: 'Merge, split, and convert PDFs to and from images, all in your browser.' },
  'document-photos': { title: 'Document Photos', description: 'Passport, PAN, visa, and exam photos resized to published form specs.' },
  'text-tools': { title: 'Text Tools', description: 'Word counter, case converter, text repeater, text to speech, and more.' },
  'developer-tools': { title: 'Developer Tools', description: 'Base64, JSON formatter, hash generator, UUID, QR codes, and more.' },
  'calculators': { title: 'Calculators', description: 'Age, EMI, GST, percentage, interest, date, and unit conversions.' },
};

const categoryOrder = ['image-tools', 'format-converters', 'video-tools', 'pdf-utilities', 'document-photos', 'text-tools', 'developer-tools', 'calculators'];

export default function ToolsPage() {
  const grouped = categoryOrder.map((catSlug) => ({
    slug: catSlug,
    ...categoryInfo[catSlug],
    tools: tools.filter((t) => t.category === catSlug),
  }));

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-4">
            <LayoutGrid size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">All Tools</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {TOOL_COUNT_LABEL} free, browser-based tools for images, PDFs, documents, and text — zero uploads, zero latency, absolute privacy.
          </p>
        </div>

        <AdPlaceholder />

        <MobileToolSearch
          tools={tools.map(({ name, slug, category }) => ({ name, slug, category }))}
          categories={categoryOrder.map((slug) => ({ slug, title: categoryInfo[slug].title }))}
        />

        {grouped.map((group, i) => (
          <section key={group.slug} id={group.slug} className="scroll-mt-28 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{group.title}</h2>
              <p className="text-muted-foreground">{group.description}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
              {group.tools.map((tool) => (
                <Link key={tool.slug} href={`/tools/${tool.slug}`}>
                  <div className="group glass p-4 sm:p-8 rounded-2xl sm:rounded-3xl border transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 flex flex-col h-full">
                    <div className={`icon-shine w-10 h-10 sm:w-14 sm:h-14 ${tool.color} rounded-xl sm:rounded-2xl flex items-center justify-center text-white mb-3 sm:mb-8 group-hover:rotate-12 transition-transform`}>
                      <tool.icon size={20} className="sm:hidden" />
                      <tool.icon size={28} className="hidden sm:block" />
                    </div>
                    <h3 className="text-base sm:text-2xl font-bold mb-1.5 sm:mb-4">{tool.name}</h3>
                    <p className="text-xs sm:text-base text-muted-foreground leading-snug sm:leading-relaxed flex-grow mb-3 sm:mb-8 line-clamp-3 sm:line-clamp-none">{tool.description}</p>
                    <div className="inline-flex items-center justify-center h-11 sm:h-12 px-3 sm:px-6 rounded-lg sm:rounded-xl bg-primary text-primary-foreground font-semibold text-xs sm:text-base group-hover:scale-105 transition-all">
                      Launch Tool <ArrowRight size={16} className="ml-1.5 sm:ml-2" />
                    </div>
                  </div>
                </Link>
              ))}
              {i === grouped.length - 1 && (
                <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-dashed flex flex-col items-center justify-center text-center opacity-60">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 bg-muted rounded-xl sm:rounded-2xl flex items-center justify-center text-muted-foreground mb-3 sm:mb-4">
                    <Zap size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">More coming soon</h3>
                  <p className="text-muted-foreground text-sm">We&apos;re constantly working on new professional tools.</p>
                </div>
              )}
            </div>
          </section>
        ))}

        <AdPlaceholder className="mt-12" />
      </div>
    </div>
  );
}
