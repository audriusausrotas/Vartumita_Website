<script setup lang="ts">
// Straipsnio viršus: antraštė, data ir viršelis
import type { SitePage } from '../svetaine/tipai'

defineProps<{ page: SitePage }>()
</script>

<template>
  <PageHero :title="page.title">
    <time v-if="page.date" :datetime="page.date" class="text-white/80">{{ longDate(page.date) }}</time>
  </PageHero>
  <div v-if="page.cover?.[0]" class="container-page pt-12">
    <AppImage :src="page.cover[0].src" :alt="page.cover[0].alt || page.title" priority sizes="(min-width: 1024px) 1024px, 100vw" class="mx-auto max-h-150 w-full max-w-5xl object-cover" />
  </div>
</template>
