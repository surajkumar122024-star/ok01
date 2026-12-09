import SlugGeneratorClient from './SlugGeneratorClient'
import { RelatedTools } from '@/components/RelatedTools';
import { getRelatedTools } from '@/lib/related-tools';

export const metadata = {
  title: 'URL Slug Generator — Text to SEO-Friendly Slug (Free)',
  description: 'Turn any title into a clean URL slug. Remove stop words, set a max length, and choose hyphen or underscore. Free and private.',
  keywords: 'url slug generator online, convert text to slug, seo friendly url generator, generate slug from title free',
  alternates: { canonical: '/tools/slug-generator' },
}

export default function SlugGeneratorPage() {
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
            url: 'https://oldtools.online/tools/slug-generator',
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
      <SlugGeneratorClient />
      <RelatedTools tools={getRelatedTools('slug-generator')} />
    </>
  );
}