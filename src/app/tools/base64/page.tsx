import Base64Client from './Base64Client'
import { RelatedTools } from '@/components/RelatedTools';
import { getRelatedTools } from '@/lib/related-tools';

export const metadata = {
  robots: { index: false, follow: true },
  title: 'Base64 Encoder/Decoder Online — Free & Instant',
  description: 'Convert text to Base64 or decode Base64 back to text instantly in your browser. Free, private, no sign-up.',
  keywords: 'base64 encoder decoder online, convert text to base64 online, base64 to text converter free, encode string to base64 online',
  alternates: { canonical: '/tools/base64' },
}

export default function Base64Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: metadata.title,
            description: metadata.description,
            url: 'https://oldtools.online/tools/base64',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          }),
        }}
      />
      <Base64Client />
      <RelatedTools tools={getRelatedTools('base64')} />
    </>
  );
}