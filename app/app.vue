<script setup lang="ts">
// Bendri laukai – prieš piešiant bet kurį puslapį. Klaida galima tik redaktoriaus peržiūroje (nebegalioja žetonas).
const { error } = await useSiteLoad()
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 503, message: 'Peržiūra nepasiekiama', fatal: true })

const site = useSite()
const { t } = useContent()
const { siteUrl } = useRuntimeConfig().public

// Struktūrizuoti įmonės duomenys Google'ui (adresas, telefonas, veiklos sritis)
// Pagrindinė spalva (bendras laukas)
const color = computed(() => t('theme.color'))

useHead({
  htmlAttrs: { style: () => (/^#[0-9a-f]{6}$/.test(color.value) ? `--accent: ${color.value}` : undefined) },
  script: [
    {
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
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
