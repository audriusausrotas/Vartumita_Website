<script setup lang="ts">
import type { SiteImage } from '~/composables/useContent'

// Tekstas + nuotraukos dviem stulpeliais (paslaugų puslapiai). `reverse` – nuotraukos kairėje.
withDefaults(
  defineProps<{
    title?: string
    paragraphs: string[]
    images: SiteImage[]
    alt: string
    reverse?: boolean
  }>(),
  { reverse: false },
)
</script>

<template>
  <div class="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
    <div :class="reverse ? 'lg:order-2' : ''">
      <template v-if="title">
        <h2 class="text-[28px] leading-snug font-bold text-dark sm:text-[32px]">{{ title }}</h2>
        <span class="my-6 block h-0.5 w-14 bg-brand-bright" aria-hidden="true" />
      </template>
      <div class="space-y-4">
        <p v-for="(p, i) in paragraphs" :key="i">{{ p }}</p>
      </div>
      <slot />
    </div>

    <div :class="['grid gap-4', images.length > 1 ? 'sm:grid-cols-2 lg:grid-cols-1' : '']">
      <AppImage
        v-for="(img, i) in images"
        :key="img.src"
        :src="img.src"
        :alt="img.alt || `${alt} – nuotrauka ${i + 1}`"
        sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
        class="aspect-[4/3] w-full object-cover shadow-md"
      />
    </div>
  </div>
</template>
