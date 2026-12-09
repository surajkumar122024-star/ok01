import PercentageCalculatorClient from './PercentageCalculatorClient'
import { RelatedTools } from '@/components/RelatedTools';
import { getRelatedTools } from '@/lib/related-tools';

export const metadata = {
  title: 'Percentage & Discount Calculator — % Off, Sale Price, Increase',
  description: 'Calculate percentages, discounts, sale prices, and percentage increase or decrease. Find the price after a discount or the discount % from two prices.',
  keywords: 'percentage calculator, discount percentage calculator, how to calculate discount percentage, sale price calculator, percentage increase calculator, percentage decrease calculator, what percent of',
  alternates: { canonical: '/tools/percentage-calculator' },
}

export default function PercentageCalculatorPage() {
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
            url: 'https://oldtools.online/tools/percentage-calculator',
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
      <PercentageCalculatorClient />
      <RelatedTools tools={getRelatedTools('percentage-calculator')} />
    </>
  );
}