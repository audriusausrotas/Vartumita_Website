<script setup lang="ts">
import type { SiteImage } from '../svetaine/tipai'

defineProps<{ title: string; images: SiteImage[]; background: string; pageTitle?: string }>()
</script>

<template>
  <section :class="['py-16', background === 'mist' ? 'bg-mist' : '']">
    <div class="container-page">
      <SectionHeading v-if="title" :title="title" />
      <PhotoGrid :items="images.map((image) => ({ src: image.src, alt: image.alt || title || pageTitle || '' }))" />
    </div>
  </section>
</template>
