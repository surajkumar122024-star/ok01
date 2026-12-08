import { Metadata } from 'next';
import ExamPhotoClient from './ExamPhotoClient';
import { RelatedTools } from '@/components/RelatedTools';
import { getRelatedTools } from '@/lib/related-tools';

export const metadata: Metadata = {
  title: 'Exam Photo, Signature & Thumb Resizer for IBPS & SSC — Free',
  description: 'Resize photo, signature, left thumb and handwritten declaration to IBPS and SSC pixel and KB limits. Runs in your browser, nothing is uploaded.',
  keywords: 'ibps photo size, ibps signature size, ssc signature size, exam photo resizer, handwritten declaration size, left thumb impression size',
  openGraph: {
    title: 'Exam Photo, Signature & Thumb Resizer for IBPS & SSC — Free',
    description: 'Resize your photo, signature, thumb impression and declaration to IBPS and SSC limits, privately in your browser.',
    type: 'website',
  },
  alternates: { canonical: '/tools/exam-photo' },
};

export default function ExamPhotoPage() {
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
            url: 'https://oldtools.online/tools/exam-photo',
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
      <ExamPhotoClient />
      <RelatedTools tools={getRelatedTools('exam-photo')} />
    </>
  );
}