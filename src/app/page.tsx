import { TOOL_COUNT_LABEL } from '@/lib/tool-count';
import Link from 'next/link';
import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import {
  Zap,
  ShieldCheck,
  Smartphone,
  ArrowRight,
  Image as ImageIcon,
  Maximize,
  RotateCcw,
  CheckCircle2,
  FileImage,
  Layers,
  FileText,
  Code2,
  MousePointerClick,
  Download,
  GraduationCap,
  Paintbrush,
  Briefcase,
  Lock,
  ServerOff,
  Gauge,
  Star,
  BookOpen,
  Film,
  Braces,
  FileArchive,
  ScanText,
  QrCode,
} from 'lucide-react';
import { HeroParticlesLoader } from '@/components/HeroParticlesLoader';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { FaqSection } from '@/components/FaqSection';

export const metadata: Metadata = {
  title: 'OLD TOOLS — Free Browser-Based Image, PDF & Text Tools',
  description: `OLD TOOLS offers ${TOOL_COUNT_LABEL} free online tools for image compression, format conversion, PDF utilities, video, text, documents, and everyday tasks. Explore practical browser-based tools and clear usage guides. No sign-up required.`,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'OLD TOOLS — Free Browser-Based Image, PDF & Text Tools',
    description: 'Free browser-based tools for images, PDFs, video, text and documents.',
    type: 'website',
    url: 'https://oldtools.online',
  },
};

const stats = [
  { label: 'Free tools', value: TOOL_COUNT_LABEL },
  { label: 'Browser-based tools', value: 'Available' }, 
  { label: 'Sign-up required', value: 'None' },
  { label: 'Cost to use', value: '$0' },
];

const categories = [
  {
    name: 'Image Tools',
    description: 'Compress, resize, crop, rotate, watermark, and pick colors from any photo.',
    icon: ImageIcon,
    href: '/tools#image-tools',
    gradient: 'from-blue-600 to-blue-800',
  },
  {
    name: 'Format Converters',
    description: 'Move between JPG, PNG, WebP, HEIC, and SVG in your browser.',
    icon: Layers,
    href: '/tools#format-converters',
    gradient: 'from-sky-500 to-cyan-600',
  },
  {
    name: 'Video Tools',
    description: 'Compress, convert, and turn videos into GIFs — right in your browser.',
    icon: Film,
    href: '/tools#video-tools',
    gradient: 'from-purple-600 to-indigo-700',
  },
  {
    name: 'PDF Utilities',
    description: 'Merge, split, compress, and convert PDFs to and from images, all in your browser.',
    icon: FileText,
    href: '/tools#pdf-utilities',
    gradient: 'from-cyan-600 to-teal-700',
  },
  {
    name: 'Document Photos',
    description: 'Passport, PAN, visa, and exam photos resized to published form specs.',
    icon: FileImage,
    href: '/tools#document-photos',
    gradient: 'from-indigo-600 to-blue-700',
  },
  {
    name: 'Text Tools',
    description: 'Word counter, case converter, text repeater, text to speech, and more.',
    icon: Code2,
    href: '/tools#text-tools',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Developer Tools',
    description: 'Base64, JSON formatter, hash generator, UUID, QR codes, and more.',
    icon: Braces,
    href: '/tools#developer-tools',
    gradient: 'from-slate-600 to-slate-800',
  },
  {
    name: 'Calculators',
    description: 'Age, EMI, GST, percentage, interest, date, and unit conversions.',
    icon: Maximize,
    href: '/tools#calculators',
    gradient: 'from-teal-500 to-blue-600',
  },
];

const tools = [
  {
    name: 'Image Compressor',
    slug: 'compressor',
    description: 'Reduce file size while keeping high quality.',
    icon: RotateCcw,
    color: 'bg-blue-500',
  },
  {
    name: 'PDF Compressor',
    slug: 'pdf-compressor',
    description: 'Shrink PDF file size right in your browser.',
    icon: FileArchive,
    color: 'bg-orange-600',
  },
  {
    name: 'Exam Photo Resizer',
    slug: 'exam-photo',
    description: 'Resize your photo for exam and job application forms.',
    icon: GraduationCap,
    color: 'bg-indigo-600',
  },
  {
    name: 'Image to PDF',
    slug: 'image-to-pdf',
    description: 'Convert multiple images to a single PDF file instantly.',
    icon: FileImage,
    color: 'bg-red-500',
  },
  {
    name: 'Image Resizer',
    slug: 'resizer',
    description: 'Change dimensions with pixel-perfect accuracy.',
    icon: Maximize,
    color: 'bg-cyan-500',
  },
  {
    name: 'Image to Text (OCR)',
    slug: 'image-to-text',
    description: 'Extract text from any image or screenshot instantly.',
    icon: ScanText,
    color: 'bg-cyan-700',
  },
  {
    name: 'PDF Merge',
    slug: 'pdf-merge',
    description: 'Combine multiple PDF files into a single document.',
    icon: FileText,
    color: 'bg-orange-500',
  },
  {
    name: 'QR Code Generator',
    slug: 'qr-code-generator',
    description: 'Create a QR code for a URL, text, Wi-Fi, or contact card.',
    icon: QrCode,
    color: 'bg-violet-500',
  },
];

const featuredPosts = [
  {
    title: 'How to Compress Images and Keep Them Sharp',
    slug: 'how-to-compress-images',
    excerpt: 'A practical walkthrough of quality settings, formats, and when compression actually helps.',
  },
  {
    title: 'JPG vs PNG vs WebP — Which Format Should You Use?',
    slug: 'jpg-vs-png-vs-webp',
    excerpt: 'A side-by-side comparison of the three most common image formats and where each one wins.',
  },
  {
    title: 'How to Convert HEIC to JPG: Complete Guide',
    slug: 'how-to-convert-heic-to-jpg',
    excerpt: "Why iPhone photos won't open everywhere, and how to fix it in seconds.",
  },
  {
    title: 'How to Convert Images to PDF Online',
    slug: 'how-to-convert-image-to-pdf',
    excerpt: 'Combine photos and scans into one properly ordered PDF, right in your browser.',
  },
  {
    title: 'How to Convert PNG to JPG Online',
    slug: 'how-to-convert-png-to-jpg',
    excerpt: 'Shrink PNG files by switching to JPG, with no upload and no quality surprises.',
  },
  {
    title: 'How to Merge PDF Files',
    slug: 'how-to-merge-pdf-files',
    excerpt: 'Combine several PDFs into a single document in a few clicks.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-32 pb-12 md:pb-20 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-primary/10 to-transparent -z-10 blur-3xl opacity-50" />
        <HeroParticlesLoader />
        <div className="max-w-7xl mx-auto text-center space-y-6 md:space-y-8">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            <Zap size={16} fill="currentColor" />
            <span>{TOOL_COUNT_LABEL} free online tools for everyday tasks</span>
          </div>
          <h1 className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both text-5xl md:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-[1.1]">
            Your File, Fixed <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Before the Page Even Loads.
            </span>
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            OLD TOOLS is a free suite of browser-based tools for images, PDFs, video, text, documents, and everyday tasks. Supported file-processing tools work locally in your browser, so your files do not need to be sent to our servers. No account is required.
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 fill-mode-both flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 text-lg rounded-xl shadow-xl shadow-primary/25 transition-transform duration-300 hover:scale-105" asChild>
              <Link href="/tools">
                Browse All Tools <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-xl glass border-2 hover:border-primary transition-all duration-300 hover:scale-105" asChild>
              <Link href="/about">How it works</Link>
            </Button>
          </div>

          {/* Signature: live conversion strip — a small honest demo of what actually happens */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700 fill-mode-both pt-6 md:pt-10 flex justify-center" aria-hidden="true">
            <div className="glass border rounded-2xl px-6 py-5 inline-flex items-center gap-4 sm:gap-6">
              <div className="convert-cycle flex items-center gap-4 sm:gap-6 min-w-[260px] sm:min-w-[320px]">
                {[
                  { from: 'photo.heic', to: 'photo.jpg' },
                  { from: 'image.png', to: 'image.webp' },
                  { from: 'scan.pdf', to: 'scan.png' },
                ].map((pair, i) => (
                  <div
                    key={pair.from}
                    className="convert-item flex items-center gap-3 sm:gap-4"
                    style={{ animationDelay: `${i * 3.2}s` }}
                  >
                    <span className="font-mono text-sm sm:text-base px-3 py-1.5 rounded-lg bg-muted text-muted-foreground border">
                      {pair.from}
                    </span>
                    <span className="convert-arrow text-primary">
                      <ArrowRight size={20} />
                    </span>
                    <span className="font-mono text-sm sm:text-base px-3 py-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
                      {pair.to}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="px-4 pb-8 md:pb-12">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both glass border-2 border-transparent rounded-2xl p-6 text-center transition-all duration-300 hover:border-primary/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
              style={{ animationDuration: '700ms', animationDelay: `${800 + i * 100}ms` }}
            >
              <div className="text-3xl font-extrabold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Ad Space */}
      <div className="max-w-7xl mx-auto px-4 w-full mb-12">
        <AdPlaceholder />
      </div>

      {/* Tool Preview Showcase */}
      <section className="px-4 pb-20">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">
              Preview
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">See The Tool Before You Use It</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Real interface previews for each tool, so you know exactly what you&apos;re getting before clicking in.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Image Compressor',
                desc: 'Drag, compress, download — all in-browser, no upload to any server.',
                badge: '100% Client-Side',
                image: '/card-compressor-v2.jpg',
                href: '/tools/compressor',
              },
              {
                title: 'JPG to PNG Converter',
                desc: 'Convert JPG images to PNG right in your browser, with no upload.',
                badge: 'Free · No Signup',
                image: '/card-jpg-to-png-v2.jpg',
                href: '/tools/jpg-to-png',
              },
              {
                title: 'Exam Photo Resizer',
                desc: 'Resize your photo to common exam-form dimensions; always check the official notification.',
                badge: 'Made for Indian Forms',
                image: '/preview-exam-photo.jpg',
                href: '/tools/exam-photo',
              },
            ].map((card, i) => (
              <Link
                key={card.title}
                href={card.href}
                className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both glass border-2 border-transparent rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/40 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary/10 block"
                style={{ animationDuration: '700ms', animationDelay: `${i * 100}ms` }}
              >
                <div className="aspect-video bg-muted/40 border-b overflow-hidden relative">
                  <img
                    src={card.image}
                    alt={`${card.title} tool interface preview`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 text-left">
                  <h3 className="font-semibold text-lg mb-1.5">{card.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{card.desc}</p>
                  <span className="inline-block mt-3 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    {card.badge}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <figure className="max-w-4xl mx-auto mt-10">
            <Link href="/tools/compressor" className="block rounded-2xl overflow-hidden border hover:border-primary/40 transition-colors">
              <img
                src="/showcase-compressor.jpg"
                alt="Image Compressor showing original and compressed file sizes"
                width={1244}
                height={700}
                className="w-full h-auto"
                loading="lazy"
              />
            </Link>
            <figcaption className="text-sm text-muted-foreground text-center mt-3">
              Image Compressor at 20% quality: 23.41 KB down to 8.49 KB.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">
              Premium UI
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">Browse by Category</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Eight categories covering everything from quick image edits to developer utilities.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {categories.map((cat, i) => (
              <Link key={cat.name} href={cat.href}>
                <div
                  className={`shine-card group h-full p-4 sm:p-6 bg-gradient-to-br ${cat.gradient} text-white border-2 border-white/10 transition-all duration-300 hover:border-white/60 hover:scale-[1.03] hover:shadow-2xl`}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3 sm:mb-5 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                    <cat.icon size={18} className="sm:hidden" />
                    <cat.icon size={22} className="hidden sm:block" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold mb-1.5 sm:mb-2">{cat.name}</h3>
                  <p className="text-white/80 text-xs sm:text-sm leading-snug sm:leading-relaxed mb-3 sm:mb-4 line-clamp-3 sm:line-clamp-none">{cat.description}</p>
                  <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold group-hover:gap-2 transition-all">
                    Explore <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Tools Grid */}
      <section id="tools" className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Most Used Tools</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A quick shortcut to the tools people reach for most often.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {tools.map((tool) => (
              <Link key={tool.slug} href={`/tools/${tool.slug}`}>
                <div className="group h-full p-4 sm:p-6 glass rounded-2xl border-2 border-transparent transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1.5">
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 ${tool.color} rounded-xl flex items-center justify-center text-white mb-3 sm:mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <tool.icon size={20} className="sm:hidden" />
                    <tool.icon size={24} className="hidden sm:block" />
                  </div>
                  <h3 className="text-base sm:text-xl font-bold mb-1.5 sm:mb-2">{tool.name}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-snug sm:leading-relaxed mb-3 sm:mb-6 line-clamp-3 sm:line-clamp-none">{tool.description}</p>
                  <div className="text-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Launch Tool <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Button size="lg" variant="outline" className="rounded-xl glass" asChild>
              <Link href="/tools">
                View All {TOOL_COUNT_LABEL} Tools <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BOTTOM SECTION — REDESIGNED (Why Choose → Final CTA)          */}
      {/* ============================================================ */}

      {/* 1. Why Choose OLD TOOLS — 6 premium feature cards */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">
              Why OLD TOOLS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Built Differently From Other Tool Sites
            </h2>
            <p className="text-muted-foreground text-lg">
              Every design decision here traces back to one idea: your files are yours, and a tool
              shouldn&apos;t need to see them to be useful.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Privacy by Design',
                description:
                  'Supported file-processing tools run in your browser using web APIs. Check each tool’s instructions for its supported formats and processing requirements.',
              },
              {
                icon: Zap,
                title: 'Instant Results',
                description:
                  'Skipping the upload step entirely means results appear the moment you click — even on a slow mobile connection.',
              },
              {
                icon: Gauge,
                title: 'No Paywalls',
                description:
                  'Every tool is free, with no account, no watermark, and no artificial file-size limit hiding behind a subscription.',
              },
              {
                icon: Smartphone,
                title: 'Works Everywhere',
                description:
                  'Fully responsive across desktop, tablet, and mobile, so the same workflow holds up wherever you are.',
              },
              {
                icon: Lock,
                title: 'No Account Needed',
                description:
                  'Open a tool and use it immediately. No sign-up form, no email capture, no friction between you and your result.',
              },
              {
                icon: ServerOff,
                title: 'Zero Server Storage',
                description:
                  'There is no database of uploaded files sitting on a server, because there is no upload step to begin with.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group relative p-8 rounded-3xl border-2 border-transparent bg-card/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/50"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <item.icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. How It Works — 3 steps */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">
              Simple by Design
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">How It Works</h2>
            <p className="text-muted-foreground text-lg">
              Most tools follow a simple browser-based workflow. Individual steps vary by tool and file type.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-9 left-[16.5%] right-[16.5%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            {[
              {
                icon: MousePointerClick,
                step: '01',
                title: 'Choose a Tool',
                description: `Pick from ${TOOL_COUNT_LABEL} tools organized by category — image, PDF, or text.`,
              },
              {
                icon: Zap,
                step: '02',
                title: 'Process Instantly',
                description: 'Your file is handled locally in your browser the moment you upload it.',
              },
              {
                icon: Download,
                step: '03',
                title: 'Download Result',
                description: 'Get your finished file immediately — no waiting, no watermark.',
              },
            ].map((item, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center space-y-4">
                <div className="relative z-10 w-[72px] h-[72px] rounded-2xl bg-background border-2 border-primary/20 flex items-center justify-center text-primary shadow-lg shadow-primary/5">
                  <item.icon size={28} />
                </div>
                <span className="text-xs font-bold text-primary/50 tracking-widest">STEP {item.step}</span>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-[240px]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Blog Posts */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="space-y-4 max-w-xl">
              <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">
                From the Blog
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Guides &amp; Tutorials</h2>
              <p className="text-muted-foreground text-lg">
                Practical, in-depth guides on formats, compression, and getting the most out of each tool.
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all whitespace-nowrap"
            >
              View all articles <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {featuredPosts.map((post) => (
              <div
                key={post.slug}
                className="group h-full flex flex-col rounded-3xl border bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30"
              >
                <div className="p-4 sm:p-7 flex flex-col flex-1">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-3 sm:mb-5">
                    <BookOpen size={16} className="sm:hidden" />
                    <BookOpen size={18} className="hidden sm:block" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold mb-1.5 sm:mb-2 leading-snug flex-shrink-0 line-clamp-2 sm:line-clamp-none">{post.title}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-snug sm:leading-relaxed flex-1 mb-3 sm:mb-6 line-clamp-2 sm:line-clamp-none">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary group-hover:gap-2 transition-all"
                  >
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center sm:hidden">
            <Button size="lg" variant="outline" className="rounded-xl glass" asChild>
              <Link href="/blog">
                View All Articles <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Long Educational Content */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">
              Deep Dive
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">A Practical Guide to File Tools</h2>
            <p className="text-muted-foreground text-lg">
              Understanding what these tools actually do — and why processing happens in your
              browser instead of on a server — helps you pick the right tool for the job.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border bg-card/50 backdrop-blur-sm p-8 space-y-3">
              <h3 className="text-xl font-bold">Understanding Image Compression</h3>
              <p className="text-muted-foreground leading-relaxed">
                Image compression reduces a photo&apos;s file size by removing redundant or less
                noticeable data. Lossy compression, used by formats like JPG and WebP, discards
                some detail permanently in exchange for a much smaller file — usually without any
                visible difference at normal viewing sizes. Lossless compression, used by PNG,
                preserves every original pixel but produces larger files as a result. Our{' '}
                <Link href="/tools/compressor" className="text-primary underline underline-offset-2">
                  Image Compressor
                </Link>{' '}
                uses adjustable lossy compression so you can find the exact balance between file
                size and visual quality for your specific use case, whether that&apos;s a website
                thumbnail or a print-ready photo.
              </p>
            </div>

            <div className="rounded-3xl border bg-card/50 backdrop-blur-sm p-8 space-y-3">
              <h3 className="text-xl font-bold">Why Image Format Conversion Matters</h3>
              <p className="text-muted-foreground leading-relaxed">
                Not every format works everywhere. HEIC, the default format on modern iPhones,
                isn&apos;t recognized by many Windows applications and older Android devices. SVG,
                great for scalable logos, can&apos;t be pasted directly into most photo editors. WebP
                loads faster on websites but isn&apos;t accepted by every upload form. Converting
                between formats — through tools like{' '}
                <Link href="/tools/jpg-to-png" className="text-primary underline underline-offset-2">
                  JPG to PNG
                </Link>
                ,{' '}
                <Link href="/tools/heic-to-jpg" className="text-primary underline underline-offset-2">
                  HEIC to JPG
                </Link>
                , or{' '}
                <Link href="/tools/webp-converter" className="text-primary underline underline-offset-2">
                  WebP Converter
                </Link>{' '}
                — is less about preference and more about compatibility: making sure the file
                actually opens where you&apos;re sending it.
              </p>
            </div>

            <div className="rounded-3xl border bg-card/50 backdrop-blur-sm p-8 space-y-3">
              <h3 className="text-xl font-bold">PDF Utilities for Everyday Documents</h3>
              <p className="text-muted-foreground leading-relaxed">
                PDFs remain the standard format for anything that needs to look the same on every
                device — contracts, applications, reports. But a single PDF workflow rarely covers
                every situation: sometimes you need to combine several scanned pages into one file
                with{' '}
                <Link href="/tools/pdf-merge" className="text-primary underline underline-offset-2">
                  PDF Merge
                </Link>
                , pull out just a few pages with{' '}
                <Link href="/tools/pdf-split" className="text-primary underline underline-offset-2">
                  PDF Split
                </Link>
                , or turn image files into a submittable PDF with{' '}
                <Link href="/tools/image-to-pdf" className="text-primary underline underline-offset-2">
                  Image to PDF
                </Link>
                . Doing this in a browser avoids installing desktop PDF software just for a
                one-time task.
              </p>
            </div>

            <div className="rounded-3xl border bg-card/50 backdrop-blur-sm p-8 space-y-3">
              <h3 className="text-xl font-bold">Browser-Based Processing and File Security</h3>
              <p className="text-muted-foreground leading-relaxed">
                The core design decision behind OLD TOOLS is that processing happens entirely
                client-side — inside your browser, using your device&apos;s own processing power.
                Traditional online tools upload your file to a remote server, process it there,
                and send back the result; during that round trip, your file exists on infrastructure
                you have no visibility into. Browser-based tools skip that step entirely. Your photo
                of a bank statement, your child&apos;s document scan, or your unpublished design file
                stays on your device the entire time — it&apos;s simply read into memory, transformed
                using standard web APIs, and offered back to you as a download. There is no
                database entry, no temporary storage bucket, and nothing to accidentally leave
                exposed on a misconfigured server.
              </p>
            </div>

            <div className="rounded-3xl border bg-card/50 backdrop-blur-sm p-8 space-y-3">
              <h3 className="text-xl font-bold">Online Productivity Without the Overhead</h3>
              <p className="text-muted-foreground leading-relaxed">
                A lot of everyday tasks don&apos;t need a full desktop application — they need a quick,
                reliable tool that&apos;s available the moment you think of it. Checking a word count
                before submitting an assignment, formatting a JSON response while debugging an API,
                or generating a strong password for a new account are all two-minute tasks that
                shouldn&apos;t require downloading software. Keeping these tools free, fast, and
                install-free is a deliberate choice to reduce friction for exactly that kind of
                everyday work.
              </p>
            </div>

            <div className="rounded-3xl border bg-card/50 backdrop-blur-sm p-8 space-y-3">
              <h3 className="text-xl font-bold">Best Practices When Working With Files Online</h3>
              <ul className="list-disc list-outside pl-5 space-y-2 text-muted-foreground leading-relaxed">
                <li>
                  Prefer tools that clearly state they process files locally, especially for
                  personal documents like ID scans or financial statements.
                </li>
                <li>
                  Compress images before uploading them to websites or forms — large files slow
                  down page loads and can hit upload size limits.
                </li>
                <li>
                  Double-check exact pixel dimensions and file size limits before submitting
                  document photos, since requirements vary between forms and countries.
                </li>
                <li>
                  Keep a backup of the original file before converting or compressing, in case you
                  need the unmodified version later.
                </li>
                <li>
                  Use a password manager alongside a generator like our{' '}
                  <Link href="/tools/password-generator" className="text-primary underline underline-offset-2">
                    Password Generator
                  </Link>{' '}
                  so unique, strong passwords stay practical across every account.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Who It's For */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase">
              Who It&apos;s For
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Students, Designers, Developers, Businesses &amp; Content Creators
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {[
              { icon: GraduationCap, label: 'Students' },
              { icon: Paintbrush, label: 'Designers' },
              { icon: Code2, label: 'Developers' },
              { icon: Briefcase, label: 'Businesses' },
              { icon: Star, label: 'Content Creators' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border bg-card/50 backdrop-blur-sm text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <item.icon size={20} />
                </div>
                <span className="text-sm font-semibold">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Privacy & Security */}
      <section className="py-24 px-4 bg-primary text-primary-foreground overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full -ml-48 -mb-48 blur-3xl" />
        <div className="max-w-4xl mx-auto text-center space-y-8 relative">
          <span className="inline-block text-xs font-semibold tracking-widest text-primary-foreground/70 uppercase">
            Privacy &amp; Security
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Privacy Is the Architecture, Not a Promise
          </h2>
          <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto">
            We don&apos;t ask you to trust a privacy policy about what happens to your uploaded
            file — because there is no upload. Every tool is built so your file physically cannot
            leave your device while it&apos;s being processed.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            {[
              { icon: ServerOff, label: 'No File Uploads' },
              { icon: Lock, label: 'Browser-Based Processing' },
              { icon: ShieldCheck, label: 'No Account Required' },
              { icon: CheckCircle2, label: 'No Account Required' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-sm font-medium bg-white/10 backdrop-blur-sm px-5 py-2.5 rounded-full border border-white/20 hover:bg-white/15 transition-colors"
              >
                <item.icon size={16} />
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Space */}
      <div className="max-w-7xl mx-auto px-4 w-full py-12">
        <AdPlaceholder />
      </div>

      {/* FAQ Section */}
      <FaqSection />

      {/* 6. Final Call-To-Action */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto relative overflow-hidden rounded-[2.5rem] border shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -z-10" />
          <div className="relative glass p-12 md:p-20 text-center space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]">
              Ready to Optimize <br className="hidden sm:block" /> Your Workflow?
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Fast, free, and forever private — OLD TOOLS keeps your files on your device
              while delivering professional results, every time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Button size="lg" className="h-14 px-10 rounded-xl text-lg shadow-xl shadow-primary/25" asChild>
                <Link href="/tools">
                  Explore All {TOOL_COUNT_LABEL} Tools <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 rounded-xl text-lg glass" asChild>
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
