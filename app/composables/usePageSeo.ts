/**
 * Puslapio <title>, aprašymas, canonical ir Open Graph – visur vienodai.
 * prefix – tekstų raktų pradžia: 'home' → home.seo.title / home.seo.description (redaguojama nustatymuose).
 */
export const usePageSeo = (prefix: string) => {
  const { t } = useContent()
  const route = useRoute()
  const { siteUrl } = useRuntimeConfig().public
  const url = `${siteUrl}${route.path === '/' ? '/' : route.path.replace(/\/$/, '')}`

  const title = () => t(`${prefix}.seo.title`)
  const description = () => t(`${prefix}.seo.description`)

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogUrl: url,
    ogImage: `${siteUrl}/og.jpg`,
    ogLocale: 'lt_LT',
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
