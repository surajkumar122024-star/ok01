import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'How to Change Your Aadhaar Photo: Online or In Person? (2026)',
  description: 'Aadhaar photos cannot be updated online. Here is how the in-person update works, what you can change online, and what to ask for at the centre.',
  keywords: 'change photo in aadhaar card, aadhaar photo update online, aadhar card edit online, aadhaar photo update centre',
  openGraph: {
    title: 'How to Change Your Aadhaar Photo: Online or In Person?',
    description: 'Aadhaar photos cannot be updated online. How the in-person update works and what you can change online.',
    url: '/blog/aadhaar-card-photo-size-guide',
    type: 'article',
  },
  alternates: { canonical: '/blog/aadhaar-card-photo-size-guide' },
}

export default function AadhaarPhotoArticle() {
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
            How to Change Your Aadhaar Photo: Online or In Person?
          </h1>
          <p className="text-muted-foreground text-lg">
            The short answer is that you cannot do it online, and you do not need to bring a photo.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>📅 Updated December 2026</span>
            <span>•</span>
            <span>⏱ 3 min read</span>
            <span>•</span>
            <span>🏷 Document Photos</span>
          </div>
        </div>

        <hr className="border-border" />

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-base leading-relaxed">

          <p>
            Many people search for a way to edit their Aadhaar photo online. Based on several published guides
            (bank, finance and news sites, checked on 9 December 2026), the photo is treated as a biometric detail,
            so it can only be updated in person. Rules and fees can change, so confirm the current process on
            uidai.gov.in before you go.
          </p>

          <h2 className="text-2xl font-bold mt-8">What you can and cannot change online</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Online (self-service):</strong> demographic details such as name, address, date of birth and gender.</li>
            <li><strong>Only in person:</strong> biometric details, which include your photograph, fingerprints and iris scan.</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8">How the photo update works</h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Find an Aadhaar Seva Kendra or enrolment centre. UIDAI&apos;s website and the mAadhaar app both list them, and you can book an appointment to save time.</li>
            <li>Ask for a biometric (photo) update and fill in the update form.</li>
            <li>Authenticate with your fingerprint or iris. Guides say this check is there so no one can swap in someone else&apos;s picture.</li>
            <li>The operator captures your photo live with the centre&apos;s camera. You do not carry or upload a photo.</li>
            <li>Pay the fee and keep the acknowledgement slip. It carries an update request number (URN) that you can use to track the request online.</li>
            <li>After the update goes through, download the updated e-Aadhaar from the UIDAI website, or order a reprint.</li>
          </ol>
          <p>
            Guides quote different fees (₹100 and ₹125 both appear), so check the current UIDAI fee schedule rather
            than relying on a number from a blog.
          </p>

          <h2 className="text-2xl font-bold mt-8">A warning about &quot;online photo change&quot; offers</h2>
          <p>
            If a website, agent or app offers to change your Aadhaar photo online for a fee, be careful. Published
            guides say UIDAI does not provide this, so treat it as a red flag and never share your Aadhaar OTP or
            biometrics with a third party. Use uidai.gov.in or the official mAadhaar app.
          </p>

          <h2 className="text-2xl font-bold mt-8">Where a 35 × 45 mm photo helps</h2>
          <p>
            You do not need a photo for the Aadhaar itself, but other forms often ask for a photo around 35 × 45 mm
            (3.5 × 4.5 cm). If yours does, the{' '}
            <Link href="/tools/aadhaar-photo" className="text-primary hover:underline">35 × 45 mm photo maker</Link> or the{' '}
            <Link href="/tools/passport-photo" className="text-primary hover:underline">Passport Photo Maker</Link> can crop
            and resize one in your browser. Use the size written on your own form.
          </p>

          <h2 className="text-2xl font-bold mt-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <p className="font-semibold">Can I update my Aadhaar photo from home?</p>
              <p className="text-muted-foreground">No. According to published guides, it needs an in-person visit with live capture.</p>
            </div>
            <div>
              <p className="font-semibold">Do I need documents or a photo for the visit?</p>
              <p className="text-muted-foreground">Guides say you generally only need your Aadhaar, since the photo is taken on the spot. Confirm with the centre when you book.</p>
            </div>
            <div>
              <p className="font-semibold">Can I choose which photo goes on my Aadhaar?</p>
              <p className="text-muted-foreground">No. The photo is the one the centre captures during your visit.</p>
            </div>
            <div>
              <p className="font-semibold">How do I track my update?</p>
              <p className="text-muted-foreground">Use the URN printed on your acknowledgement slip on the UIDAI website.</p>
            </div>
          </div>

        </div>
      </div>
    </article>
  )
}
