/**
 * Puslapio <title>, aprašymas, canonical ir Open Graph – visur vienodai.
 * prefix – tekstų raktų pradžia: 'home' → home.seo.title / home.seo.description (redaguojama nustatymuose).
 */
export const usePageSeo = (prefix: string) => {
  const { t, images } = useContent()
  const route = useRoute()
  const { siteUrl } = useRuntimeConfig().public
  const url = `${siteUrl}${route.path === '/' ? '/' : route.path.replace(/\/$/, '')}`

  const image = () => `${siteUrl}${images('og', [{ src: '/og.jpg' }])[0]?.src ?? '/og.jpg'}`
  const title = () => t(`${prefix}.seo.title`)
  const description = () => t(`${prefix}.seo.description`)

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogUrl: url,
    ogImage: image,
    ogLocale: 'lt_LT',
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
