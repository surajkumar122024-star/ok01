import { Metadata } from 'next';
import AadhaarPhotoClient from './AadhaarPhotoClient';
import { RelatedTools } from '@/components/RelatedTools';
import { getRelatedTools } from '@/lib/related-tools';

export const metadata: Metadata = {
  title: 'Aadhaar Photo Update: Online or In Person? + 35×45 mm Maker',
  description: 'Aadhaar photos are captured live at a centre, not uploaded. Learn how the update works, and crop a 35×45 mm photo for other forms in your browser.',
  keywords: 'aadhaar photo update, change photo in aadhaar card, aadhaar photo online, aadhar card edit online, 35x45 mm photo',
  openGraph: {
    title: 'Aadhaar Photo Update: Online or In Person? + 35×45 mm Maker',
    description: 'How the Aadhaar photo update works, plus a free 35×45 mm photo maker that runs in your browser.',
    type: 'website',
  },
  alternates: { canonical: '/tools/aadhaar-photo' },
};

export default function AadhaarPhotoPage() {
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
            url: 'https://oldtools.online/tools/aadhaar-photo',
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
      <AadhaarPhotoClient />
      <RelatedTools tools={getRelatedTools('aadhaar-photo')} />
    </>
  );
}