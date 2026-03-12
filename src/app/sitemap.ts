import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://torquecare.com'

  const routes = [
    '',
    '/services',
    '/services/general-service',
    '/services/brake-clutch',
    '/services/ac-electrical',
    '/services/denting-painting',
    '/services/car-detailing',
    '/pricing',
    '/about',
    '/faq',
    '/contact',
    '/resources',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))
}
