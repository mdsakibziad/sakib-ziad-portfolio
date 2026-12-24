import { notes } from '@/lib/notes'
import type { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/portfolio-content'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const routes = [
    ...['/writing',...notes.map(n=>'/writing/'+n.slug)].map(path=>({path,priority:0.7,changeFrequency:'monthly' as const})),
    { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/projects', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/projects/witlyn', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/projects/client-follow-up', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/now', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
  ]

  return routes.map((route) => ({
    url: `${SITE_CONFIG.origin}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
