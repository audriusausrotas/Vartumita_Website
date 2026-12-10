/** Puslapio <title>, aprašymas, canonical ir Open Graph – visur vienodai. */
export const usePageSeo = (seo: { title: string; description: string }) => {
  const route = useRoute()
  const { siteUrl } = useRuntimeConfig().public
  const url = `${siteUrl}${route.path === '/' ? '/' : route.path.replace(/\/$/, '')}`

  useSeoMeta({
    title: seo.title,
    description: seo.description,
    ogTitle: seo.title,
    ogDescription: seo.description,
    ogType: 'website',
    ogUrl: url,
    ogImage: `${siteUrl}/og.jpg`,
    ogLocale: 'lt_LT',
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
