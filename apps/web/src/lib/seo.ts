import type { Metadata } from 'next';
import { site } from '@/config/site';

interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export const pageMetadata = ({ title, description, path }: PageMeta): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: site.name,
    title,
    description,
    url: path,
  },
});

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  description: site.description,
};
