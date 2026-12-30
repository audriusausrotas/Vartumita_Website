<script setup lang="ts">
import type { RichNode, SiteImage } from '../svetaine/tipai'

defineProps<{ text: RichNode[]; contactLine: boolean; images: SiteImage[] }>()
</script>

<template>
  <section class="py-16">
    <div class="container-page">
      <div v-if="text.length || contactLine" class="mx-auto mb-12 max-w-4xl space-y-3 text-center">
        <RichText v-if="text.length" :nodes="text" />
        <ContactLine v-if="contactLine" />
      </div>
      <GalleryGrid :images="images" />
    </div>
  </section>
</template>
