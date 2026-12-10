<script setup lang="ts">
usePageSeo({
  title: 'Kiemo, garažo vartai, automatika | Vartumita, UAB',
  description:
    'Mūsų atliktų darbų galerija | Garažo vartai | Kiemo vartai ir varteliai | Pramoniniai vartai | Tvoros | Kelio užtvarai',
})
</script>

<template>
  <div>
    <PageHero title="Kiemo, garažo vartai, automatika" />

    <section class="py-16">
      <div class="container-page">
        <div class="mx-auto mb-12 max-w-3xl space-y-3 text-center leading-relaxed">
          <p>
            Montuojame vartus, tvoras ir teikiame garantinį ir pogarantinį kiemo, garažo vartų, pakeliamųjų užtvarų ir jiems
            skirtų automatikos sistemų remontą. Taip pat siūlome reguliarios profilaktinės priežiūros paslaugas.
          </p>
          <ContactLine />
        </div>
        <GalleryGrid />
      </div>
    </section>
  </div>
</template>
