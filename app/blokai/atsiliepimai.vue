<script setup lang="ts">
const props = defineProps<{ look: string; title: string; background: string; items: { name: string; text: string }[] }>()
const colors = useBackground(() => props.background)
</script>

<template>
  <section class="py-20" v-bind="colors">
    <div class="container-page">
      <SectionHeading v-if="title" :title="title" />

      <!-- didelės citatos viena po kitos -->
      <ul v-if="look === 'quotes'" class="mx-auto max-w-4xl space-y-14">
        <li v-for="(item, i) in items" :key="i" class="text-center">
          <span class="block h-12 font-serif text-8xl leading-none text-brand-bright" aria-hidden="true">“</span>
          <blockquote class="mt-4 font-serif text-xl leading-relaxed whitespace-pre-line text-dark sm:text-2xl">{{ item.text }}</blockquote>
          <p v-if="item.name" class="mt-5 text-ink-muted">{{ item.name }}</p>
        </li>
      </ul>

      <!-- eilutės: vardas kairėje, atsiliepimas dešinėje -->
      <ul v-else-if="look === 'rows'" class="mx-auto max-w-5xl border-t border-dark/20">
        <li v-for="(item, i) in items" :key="i" class="grid gap-x-10 gap-y-2 border-b border-dark/20 py-8 sm:grid-cols-[13rem_1fr]">
          <p class="font-serif text-lg font-bold text-dark">{{ item.name }}</p>
          <blockquote class="whitespace-pre-line">{{ item.text }}</blockquote>
        </li>
      </ul>

      <SlideStrip v-else-if="look === 'strip'" :count="items.length" item-class="w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)]">
        <template #default="{ index }">
          <div class="paper flex h-full flex-col border border-t-4 border-dark/15 border-t-brand-bright px-7 py-8">
            <span class="block h-9 font-serif text-6xl leading-none text-brand-bright" aria-hidden="true">“</span>
            <blockquote class="whitespace-pre-line">{{ items[index]!.text }}</blockquote>
            <p v-if="items[index]!.name" class="mt-auto pt-5 font-serif font-bold text-dark">{{ items[index]!.name }}</p>
          </div>
        </template>
      </SlideStrip>

      <ul v-else class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(item, i) in items" :key="i" class="paper flex flex-col px-7 py-8 shadow-[0_2px_14px_rgb(0_0_0/0.08)]">
          <span class="mb-5 block h-0.5 w-14 bg-brand-bright" aria-hidden="true" />
          <blockquote class="whitespace-pre-line">{{ item.text }}</blockquote>
          <p v-if="item.name" class="mt-auto pt-5 font-serif font-bold text-dark">{{ item.name }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
