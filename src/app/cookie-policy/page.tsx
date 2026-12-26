import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'How OLD TOOLS uses cookies and browser storage, how Google advertising cookies work, and how you can control them.',
  alternates: { canonical: '/cookie-policy' },
};

const link = 'text-primary underline';

export default function CookiePolicyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 space-y-8">
      <header>
        <h1 className="text-3xl font-bold">Cookie Policy</h1>
        <p className="text-sm text-muted-foreground mt-2">Last Updated: December 26, 2026</p>
      </header>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">What this covers</h2>
        <p>Cookies are small files a website or its partners save in your browser. Local storage is a similar browser feature. This page explains how both are used on oldtools.online.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Your consent choice</h2>
        <p>When you accept or decline in our cookie banner, we save that choice in your browser&apos;s local storage so the site can remember it.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Advertising cookies</h2>
        <p>We use, or plan to use, Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this website or other websites.</p>
        <p>
          You can turn off personalized ads in{' '}
          <a className={link} href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Controlling cookies</h2>
        <p>You can delete or block cookies and site data in your browser settings. Deleting site data also removes your saved consent choice.</p>
        <p>See our <Link className={link} href="/privacy">Privacy Policy</Link> for more, or <Link className={link} href="/contact">contact us</Link> with questions.</p>
      </section>
    </main>
  );
}
