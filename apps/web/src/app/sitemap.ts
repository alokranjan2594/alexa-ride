import type { MetadataRoute } from 'next';
import { mainNav } from '@/config/navigation';
import { site } from '@/config/site';
import { destinations } from '@/data/destinations';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    ...mainNav.map(({ href }) => href),
    ...destinations.map(({ slug }) => `/destinations/${slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
