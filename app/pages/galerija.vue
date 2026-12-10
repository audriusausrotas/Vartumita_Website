<script setup lang="ts">
usePageSeo('gallery')
const { t } = useContent()
</script>

<template>
  <div>
    <PageHero :title="t('gallery.title')" />

    <section class="py-16">
      <div class="container-page">
        <div class="mx-auto mb-12 max-w-3xl space-y-3 text-center leading-relaxed">
          <p class="whitespace-pre-line">{{ t('gallery.text') }}</p>
          <ContactLine />
        </div>
        <GalleryGrid />
      </div>
    </section>
  </div>
</template>
