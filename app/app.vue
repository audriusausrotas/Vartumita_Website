<script setup lang="ts">
const site = useSite()
const { siteUrl } = useRuntimeConfig().public

// Struktūrizuoti įmonės duomenys Google'ui (adresas, telefonas, veiklos sritis)
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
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
        sameAs: [site.facebook],
      }),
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
