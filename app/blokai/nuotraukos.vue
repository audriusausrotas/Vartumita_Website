<script setup lang="ts">
import type { SiteImage } from '../svetaine/tipai'

const props = defineProps<{ look: string; title: string; images: SiteImage[]; background: string; pageTitle?: string }>()
const colors = useBackground(() => props.background)
</script>

<template>
  <section class="py-16" v-bind="colors">
    <div class="container-page">
      <SectionHeading v-if="title" :title="title" />
      <PhotoGrid :look="look" :items="images.map((image) => ({ src: image.src, alt: image.alt || title || pageTitle || '' }))" />
    </div>
  </section>
</template>
