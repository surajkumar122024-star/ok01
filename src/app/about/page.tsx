import { TOOL_COUNT_LABEL } from '@/lib/tool-count';
import { Metadata } from 'next';
import Link from 'next/link';
import { Shield, Zap, Globe, Lock } from 'lucide-react';
import { AdPlaceholder } from '@/components/AdPlaceholder';

export const metadata: Metadata = {
  title: { absolute: 'About OLD TOOLS – Privacy-First Browser-Based Tools' },
  description: `OLD TOOLS is an independently built suite of ${TOOL_COUNT_LABEL} free image, PDF, and text tools that run entirely in your browser.`,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">About OLD TOOLS</h1>
          <p className="text-xl text-muted-foreground">Free, fast file tools that run privately in your browser.</p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-lg leading-relaxed text-muted-foreground">
            OLD TOOLS was born from a simple observation: most &quot;online&quot; image tools are slow, full of intrusive ads, and require you to upload your files to an unknown server just to get a simple result back.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12 not-prose">
          {[
            { icon: Shield, title: "Privacy First", text: "Files processed by our browser-based tools stay on your device." },
            { icon: Zap, title: "Performance", text: "Optimized browser code for instant execution." },
            { icon: Globe, title: "Accessible", text: "Free tools for everyone, anywhere in the world." },
            { icon: Lock, title: "Private File Processing", text: "No account is needed. Supported files are processed locally in your browser and are not uploaded to our servers." }
          ].map((item, idx) => (
            <div key={idx} className="p-6 glass rounded-2xl border">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
                <item.icon size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Technology */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Our Technology</h2>
          <p className="text-muted-foreground leading-relaxed">
            We leverage modern web technologies like HTML5 Canvas, WebAssembly, and high-performance JavaScript APIs to perform complex operations — image compression, format conversion, resizing, cropping, watermarking, and more — directly on your device&apos;s hardware, with no server-side file processing involved.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            This approach protects your privacy as a direct consequence of how the tools are built, not as an added-on promise, and it also means results appear almost instantly since there&apos;s no upload or server round trip to wait for.
          </p>
        </section>

        {/* Story */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Why I Built OLD TOOLS</h2>
          <p className="text-muted-foreground leading-relaxed">
            I&apos;m Suraj Kumar, the founder and developer of OLD TOOLS. Like a lot of people, I regularly needed to compress a photo, convert a file format, or resize an image for a form — small, everyday tasks. What frustrated me was that almost every free tool online required uploading the file to an unknown server first, just to get a simple result back.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            For a quick screenshot that&apos;s a minor inconvenience. For a scanned ID document, a signed form, or a private photo, it&apos;s a real privacy concern — and it shouldn&apos;t be the trade-off you have to accept just to resize an image.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            So I built OLD TOOLS around a different approach: supported file-processing tools use browser APIs to process files locally on your device, without needing to upload them to our servers. Other tools provide text, calculation, and developer utilities directly in the browser. What started as a handful of image tools has grown into a suite of {TOOL_COUNT_LABEL} free tools covering images, PDFs, video, text, developer utilities, and calculators.
          </p>
        </section>

        {/* Mission */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            The mission is simple: <strong className="text-foreground">give people useful, professional-quality file tools without asking them to trade away their privacy.</strong> Your files belong to you, and no online tool should require you to hand over sensitive images or documents just to compress or convert them. Privacy here isn&apos;t a checkbox — it&apos;s the architecture.
          </p>
        </section>

        <AdPlaceholder />

        {/* Founder */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Who We Are</h2>
          <p className="text-muted-foreground leading-relaxed">
            OLD TOOLS is built and maintained independently by a single developer. It&apos;s not backed by outside investors or a larger company — just one person building tools they wanted to exist, and improving them based on how people actually use them.
          </p>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 border border-border rounded-2xl bg-card/50 backdrop-blur-sm">
            <div className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-1.5 border border-border shadow-sm overflow-hidden">
              <img
                src="/signature.webp"
                alt="Suraj Kumar signature"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="text-center sm:text-left pt-1">
              <p className="font-semibold text-foreground text-lg">Suraj Kumar</p>
              <p className="text-sm font-medium text-primary mt-1">Founder &amp; Developer</p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                I build and maintain OLD TOOLS end-to-end — from the tools themselves to the privacy-first architecture behind them. My focus is on keeping every tool genuinely useful, fast, and free, without asking anyone to give up their privacy to use it.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-10 px-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border">
          <h2 className="text-2xl font-bold mb-3">Ready to get started?</h2>
          <p className="text-muted-foreground mb-6">Try any of our {TOOL_COUNT_LABEL} free tools — no account needed, no files uploaded.</p>
          <Link
            href="/tools"
            className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Explore All Tools →
          </Link>
        </section>
      </div>
    </div>
  );
}
