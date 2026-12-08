import JsonFormatterClient from './JsonFormatterClient'
import { RelatedTools } from '@/components/RelatedTools';
import { getRelatedTools } from '@/lib/related-tools';

export const metadata = {
  robots: { index: false, follow: true },
  title: 'JSON Formatter & Validator Online — Free',
  description: 'Format, validate, and minify JSON online for free. Instant JSON beautifier and pretty print, right in your browser.',
  keywords: 'json formatter online, json beautifier free, validate json online, minify json online, json pretty print tool',
  alternates: { canonical: '/tools/json-formatter' },
}

export default function JsonFormatterPage() {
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
            url: 'https://oldtools.online/tools/json-formatter',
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
      <JsonFormatterClient />
      <RelatedTools tools={getRelatedTools('json-formatter')} />
    </>
  );
}