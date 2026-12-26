import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Practical Guides & Tutorials for Free Online Tools',
  description: 'Original how-to guides, worked examples, format comparisons, and practical tips for using OLD TOOLS image, PDF, video, text, document, and calculator tools.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog — OLD TOOLS',
    description: 'Original tutorials, worked examples, and practical guides for image, PDF, video, text, document, and everyday tools.',
    type: 'website',
    url: 'https://oldtools.online/blog',
  },
};

const blogs = [
  {
    slug: 'how-to-convert-png-to-jpg',
    title: 'How to Convert PNG to JPG Online — Free & Instant',
    description: 'Reduce PNG file size by up to 80% by converting to JPG format instantly in your browser.',
    date: 'June 20, 2026',
  },
  {
    slug: 'how-to-convert-image-to-pdf',
    title: 'How to Convert Images to PDF Online — Free & Private',
    description: 'Combine multiple JPG or PNG images into a single PDF file without any upload.',
    date: 'June 20, 2026',
  },
  {
    slug: 'how-to-compress-images',
    title: 'How to Compress Images and Keep Them Sharp',
    description: 'Learn how to reduce image file size while maintaining visual quality using browser-based tools.',
    date: 'June 16, 2026',
  },
  {
    slug: 'jpg-vs-png-vs-webp',
    title: 'JPG vs PNG vs WebP - Which Format Should You Use?',
    description: 'A complete guide to choosing the right image format for your website or project.',
    date: 'June 15, 2026',
  },
  {
    slug: 'how-to-convert-heic-to-jpg',
    title: 'How to Convert HEIC to JPG: Complete 2026 Guide',
    description: 'Fix iPhone photo compatibility issues by converting HEIC photos to JPG online for free.',
    date: 'July 1, 2026',
  },
  {
    slug: 'how-to-merge-pdf-files',
    title: 'How to Merge PDF Files: Complete 2026 Guide',
    description: 'Combine multiple PDF files into one document online for free in just a few clicks.',
    date: 'July 1, 2026',
  },
  {
    slug: 'image-to-text-ocr-guide',
    title: 'Image to Text (OCR) Guide: Extract Text From Any Image Free',
    description: 'Pull editable text out of a photo, screenshot, or scanned document in seconds — no typing required.',
    date: 'September 22, 2026',
  },
  {
    slug: 'how-to-compress-pdf-files',
    title: 'How to Compress a PDF Online — Free, No Upload',
    description: 'Shrink a bloated PDF down to email- or upload-friendly size, especially scanned and image-heavy files.',
    date: 'September 22, 2026',
  },
  {
    slug: 'how-to-convert-pdf-to-word',
    title: 'How to Convert PDF to Word Online — Free Text Extraction',
    description: 'Turn a locked-down PDF into an editable Word document — and know which PDFs convert cleanly.',
    date: 'September 22, 2026',
  },
];

export default function BlogPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">Blog</h1>
      <p className="text-muted-foreground mb-12">Practical guides, tutorials and explainers for image, PDF, video, text, developer and everyday productivity tools.</p>
      <div className="space-y-8">
        {blogs.map((blog) => (
          <Link href={`/blog/${blog.slug}`} key={blog.slug}>
            <div className="border rounded-xl p-6 hover:border-primary transition-colors cursor-pointer">
              <p className="text-sm text-muted-foreground mb-2">{blog.date}</p>
              <h2 className="text-xl font-semibold mb-2">{blog.title}</h2>
              <p className="text-muted-foreground">{blog.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
