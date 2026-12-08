import { Metadata } from 'next';
import UuidGeneratorClient from './UuidGeneratorClient';
import { RelatedTools } from '@/components/RelatedTools';
import { getRelatedTools } from '@/lib/related-tools';

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: 'UUID Generator — Free Online UUID v4 Generator',
  description: 'Generate random UUID v4 (GUID) values instantly. Bulk generate up to 50 at once, one-click copy. 100% browser-based, free & private.',
  keywords: 'uuid generator, guid generator, uuid v4, random uuid online, generate uuid',
  alternates: { canonical: '/tools/uuid-generator' },
};

export default function UuidGeneratorPage() {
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
            url: 'https://oldtools.online/tools/uuid-generator',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />
      <UuidGeneratorClient />
      <RelatedTools tools={getRelatedTools('uuid-generator')} />
    </>
  );
}