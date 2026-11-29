import { SITE_URL } from '@config/Site';
import { getProjectSlugs } from '@lib/projects';
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date().toISOString();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified, priority: 1 },
    ...['/projects', '/experience', '/contributions', '/contact'].map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified,
      priority: 0.8,
    })),
  ];

  const projectRoutes: MetadataRoute.Sitemap = (await getProjectSlugs()).map((slug) => ({
    url: `${SITE_URL}/projects/${slug}`,
    lastModified,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
