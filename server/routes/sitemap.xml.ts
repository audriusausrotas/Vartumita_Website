import { services } from '~~/app/data/services'

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const paths = ['/', '/paslaugos', ...services.map((s) => `/${s.slug}`), '/galerija', '/kontaktai']

  const urls = paths.map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
})
