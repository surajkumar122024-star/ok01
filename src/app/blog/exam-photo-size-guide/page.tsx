import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'IBPS and SSC Photo & Signature Size 2026: Pixels, KB and Rules',
  description: 'A one-page cheat sheet of the photo, signature, thumb and declaration sizes used in IBPS and SSC CGL/CHSL 2026 forms, and how to fix a rejected upload.',
  keywords: 'ibps photo size, ibps signature size, ibps handwritten declaration size, ssc cgl signature size, ssc chsl photo, exam photo size 2026',
  openGraph: {
    title: 'IBPS and SSC Photo & Signature Size 2026: Pixels, KB and Rules',
    description: 'Photo, signature, thumb and declaration sizes for IBPS and SSC 2026 forms, plus fixes for rejected uploads.',
    url: '/blog/exam-photo-size-guide',
    type: 'article',
  },
  alternates: { canonical: '/blog/exam-photo-size-guide' },
}

export default function ExamPhotoArticle() {
  return (
    <article className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-3xl mx-auto space-y-8">

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/blog" className="hover:text-foreground">Blog</Link>
            <span>→</span>
            <span>Document Photos</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            IBPS and SSC Photo &amp; Signature Size 2026
          </h1>
          <p className="text-muted-foreground text-lg">
            The pixel and KB limits for IBPS and SSC CGL/CHSL uploads in one place, and what to do when a portal rejects your file.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>📅 Updated December 2026</span>
            <span>•</span>
            <span>⏱ 4 min read</span>
            <span>•</span>
            <span>🏷 Document Photos</span>
          </div>
        </div>

        <hr className="border-border" />

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-base leading-relaxed">

          <p>
            Application portals reject uploads that miss the stated pixel size or KB range, and the error message
            rarely says which one you missed. The sizes below were checked on 8 December 2026 against several
            published summaries of the IBPS and SSC 2026 notices. Notices change every cycle, so confirm the numbers
            in your own notice on ibps.in or ssc.gov.in before you upload.
          </p>

          <h2 className="text-2xl font-bold mt-8">IBPS (PO, Clerk, RRB)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="text-left border-b border-border">
                  <th className="py-2 pr-4">Upload</th>
                  <th className="py-2 pr-4">Pixels</th>
                  <th className="py-2 pr-4">File size</th>
                  <th className="py-2">Format</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border"><td className="py-2 pr-4">Photograph</td><td className="py-2 pr-4">200 × 230</td><td className="py-2 pr-4">20–50 KB</td><td className="py-2">JPG/JPEG</td></tr>
                <tr className="border-b border-border"><td className="py-2 pr-4">Signature</td><td className="py-2 pr-4">140 × 60</td><td className="py-2 pr-4">10–20 KB</td><td className="py-2">JPG/JPEG</td></tr>
                <tr className="border-b border-border"><td className="py-2 pr-4">Left thumb impression</td><td className="py-2 pr-4">240 × 240</td><td className="py-2 pr-4">20–50 KB</td><td className="py-2">JPG/JPEG</td></tr>
                <tr><td className="py-2 pr-4">Handwritten declaration</td><td className="py-2 pr-4">800 × 400</td><td className="py-2 pr-4">50–100 KB</td><td className="py-2">JPG/JPEG</td></tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold mt-8">SSC CGL and CHSL</h2>
          <p>
            For the 2026 CGL and CHSL applications, the photograph is captured live inside the form, so there is no
            photo file to resize. Only the signature is uploaded: a JPG/JPEG of 10–20 KB, about 6.0 × 2.0 cm. The notice
            gives centimetres rather than pixels, so any pixel size you see online (for example 472 × 157 at 200 DPI)
            is a conversion, not an official figure.
          </p>
          <p>
            Older guides, and this site until now, often described 200 × 230 px as a general rule for SSC. That figure
            belongs to IBPS-style forms, so check your SSC notice instead of assuming it.
          </p>

          <h2 className="text-2xl font-bold mt-8">Why uploads get rejected</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Wrong dimensions:</strong> a phone photo is thousands of pixels wide, far above the preferred size.</li>
            <li><strong>Over the maximum KB:</strong> the file needs more compression or a tighter crop.</li>
            <li><strong>Under the minimum KB:</strong> very common with small images like a 140 × 60 signature, which can compress to only a few KB.</li>
            <li><strong>Wrong content:</strong> a signature in capital letters, a declaration cut off at the edge, or a thumb impression in the wrong ink.</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8">If the file is too small</h2>
          <p>
            A &quot;file too small&quot; error means the JPG is under the minimum KB. You can raise the JPEG quality, but
            a small, plain image may still stay under the limit. The{' '}
            <Link href="/tools/exam-photo" className="text-primary hover:underline">Exam Photo Resizer</Link> handles this
            by adding harmless JPEG comment data until the file reaches the range. The picture itself does not change.
          </p>

          <h2 className="text-2xl font-bold mt-8">Writing rules that apply to the paper uploads</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Signature: black ink on plain white paper, and not entirely in capital letters.</li>
            <li>Left thumb impression: blue or black ink on white paper.</li>
            <li>Handwritten declaration: English, black pen, white paper, not in capital letters, with the full text visible in the image.</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <p className="font-semibold">Do I upload a photo for SSC CGL 2026?</p>
              <p className="text-muted-foreground">According to the 2026 notice as summarised by several sources, the photo is captured live and only the signature is uploaded. Confirm in the notice for your exam.</p>
            </div>
            <div>
              <p className="font-semibold">Are the IBPS pixel sizes mandatory?</p>
              <p className="text-muted-foreground">Sources describe the pixel sizes as preferred dimensions and the KB range as the limit. Stay as close to both as you can.</p>
            </div>
            <div>
              <p className="font-semibold">My exam is not IBPS or SSC. Which size do I use?</p>
              <p className="text-muted-foreground">Use the numbers in your own notice. You can set custom sizes with the Signature Resizer or Image Resizer, then compress with the Image Compressor.</p>
            </div>
            <div>
              <p className="font-semibold">Is my image uploaded anywhere?</p>
              <p className="text-muted-foreground">No. The resizer runs in your browser, so the file stays on your device.</p>
            </div>
          </div>

          <div className="mt-10 p-6 bg-primary/10 rounded-2xl text-center space-y-3">
            <p className="font-bold text-lg">Ready to prepare your exam files?</p>
            <Link
              href="/tools/exam-photo"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition"
            >
              Open the Exam Photo Resizer →
            </Link>
          </div>

        </div>
      </div>
    </article>
  )
}
