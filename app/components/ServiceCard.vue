<script setup lang="ts">
import type { IconName } from '~/data/icons'

defineProps<{
  icon: IconName
  title: string
  text?: string
  to: string
  cta: string
}>()
</script>

<template>
  <article class="flex flex-col items-center bg-white px-6 py-9 text-center shadow-[0_2px_14px_rgb(0_0_0/0.08)]">
    <BaseIcon :name="icon" class="mb-5 h-11 w-14 text-brand" />
    <h3 class="text-lg leading-snug font-bold text-dark">{{ title }}</h3>
    <p v-if="text" class="mt-3 text-sm leading-relaxed text-ink/80">{{ text }}</p>
    <div class="mt-auto pt-6">
      <BaseButton :to="to" class="min-w-36">{{ cta }}</BaseButton>
    </div>
  </article>
</template>
