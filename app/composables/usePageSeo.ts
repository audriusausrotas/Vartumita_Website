import type { SitePage } from '../svetaine/tipai'

/** Puslapio <title>, aprašymas, canonical ir Open Graph – visur vienodai. */
export const usePageSeo = (page: () => SitePage | undefined) => {
  const { images } = useContent()
  const { siteUrl } = useRuntimeConfig().public
  const url = () => siteUrl + (page()?.path ?? '/')
  const image = () => siteUrl + (page()?.seo.image?.[0]?.src ?? page()?.cover?.[0]?.src ?? images('images.og')[0]?.src ?? '/og.jpg')
  const title = () => page()?.seo.title || page()?.title
  const description = () => page()?.seo.description || undefined

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: () => (page()?.article ? 'article' : 'website'),
    articlePublishedTime: () => page()?.date || undefined,
    ogUrl: url,
    ogImage: image,
    ogLocale: 'lt_LT',
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
