<script setup lang="ts">
import type { IconName } from '~/data/icons'

defineProps<{
  icon: IconName
  title: string
  text?: string
  link: string
  /** Mygtuko užrašas; be jo ar be nuorodos – mygtuko nėra */
  cta: string
  /** h2, kai kortelės stovi tiesiai po puslapio h1 (antraščių eilė – SEO / prieinamumui) */
  headingLevel?: 'h2' | 'h3'
}>()
</script>

<template>
  <article class="flex flex-col items-center bg-white px-6 py-12 text-center shadow-[0_2px_14px_rgb(0_0_0/0.08)]">
    <BaseIcon :name="icon" class="mb-6 h-13 w-16 text-brand-bright" />
    <component :is="headingLevel ?? 'h3'" class="text-xl leading-snug font-bold text-dark">{{ title }}</component>
    <p v-if="text" class="mt-3 leading-8 whitespace-pre-line">{{ text }}</p>
    <div v-if="link && cta" class="mt-auto pt-5">
      <BaseButton :link="link">{{ cta }}</BaseButton>
    </div>
  </article>
</template>
