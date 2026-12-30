<script setup lang="ts">
import type { RichNode } from '../svetaine/tipai'

const props = defineProps<{ title: string; background: string; items: { question: string; answer: RichNode[] }[] }>()
const colors = useBackground(() => props.background)
</script>

<template>
  <section class="py-20" v-bind="colors">
    <div class="container-page">
      <SectionHeading v-if="title" :title="title" />
      <div class="mx-auto max-w-4xl space-y-3">
        <details v-for="(item, i) in items" :key="i" class="group paper border border-dark/20">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 font-bold text-dark transition-colors hover:text-brand-bright [&::-webkit-details-marker]:hidden">
            {{ item.question }}
            <BaseIcon name="chevron-down" class="size-5 shrink-0 text-brand-bright transition-transform group-open:rotate-180" />
          </summary>
          <RichText :nodes="item.answer" class="px-6 pb-6" />
        </details>
      </div>
    </div>
  </section>
</template>
