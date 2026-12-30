import { fontOf } from '../svetaine/sriftai'

/** Visiems puslapiams (ir klaidos) bendra <head> dalis: spalva, šriftai, įmonės duomenys */
export const useSiteHead = () => {
  const site = useSite()
  const { t } = useContent()
  const { siteUrl } = useRuntimeConfig().public

  // Pagrindinė spalva ir šriftai (bendri laukai)
  const style = computed(() => {
    const color = t('theme.color')
    const [heading, text] = [fontOf(t('theme.headingFont')), fontOf(t('theme.textFont'))]
    return [/^#[0-9a-f]{6}$/.test(color) && `--accent: ${color}`, heading && `--heading-font: '${heading}'`, text && `--text-font: '${text}'`].filter(Boolean).join('; ')
  })

  useHead({
    htmlAttrs: { style },
    script: [
      {
        // Struktūrizuoti įmonės duomenys Google'ui (adresas, telefonas, veiklos sritis)
        type: 'application/ld+json',
        innerHTML: () =>
          JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HomeAndConstructionBusiness',
            name: site.name,
            url: siteUrl,
            logo: `${siteUrl}/img/logotipas-480.webp`,
            image: `${siteUrl}/og.jpg`,
            telephone: site.phone,
            email: site.email,
            vatID: site.vatCode,
            address: {
              '@type': 'PostalAddress',
              streetAddress: site.address.street,
              postalCode: site.address.postalCode,
              addressLocality: site.address.city,
              addressCountry: 'LT',
            },
            areaServed: 'LT',
            sameAs: site.facebook ? [site.facebook] : [],
          }).replaceAll('<', '\\u003c'),
      },
    ],
  })
}
