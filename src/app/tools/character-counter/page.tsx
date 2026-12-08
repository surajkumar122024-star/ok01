import CharacterCounterClient from './CharacterCounterClient'
import { RelatedTools } from '@/components/RelatedTools';
import { getRelatedTools } from '@/lib/related-tools';

export const metadata = {
  robots: { index: false, follow: true },
  title: 'Character Counter Online — Twitter & Instagram Limits',
  description: 'Count characters, words, sentences and reading time instantly. Check Twitter, Instagram bio and SMS character limits free.',
  keywords: 'character counter online, character count with limit, twitter character counter, instagram bio character counter, free character count checker',
  alternates: { canonical: '/tools/character-counter' },
}

export default function CharacterCounterPage() {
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
            url: 'https://oldtools.online/tools/character-counter',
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
      <CharacterCounterClient />
      <RelatedTools tools={getRelatedTools('character-counter')} />
    </>
  );
}