<script setup lang="ts">
defineProps<{ title: string; background: string; items: { name: string; text: string }[] }>()
</script>

<template>
  <section :class="['py-20', background === 'mist' ? 'bg-mist' : '']">
    <div class="container-page">
      <SectionHeading v-if="title" :title="title" />
      <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(item, i) in items" :key="i" class="flex flex-col bg-white px-7 py-8 shadow-[0_2px_14px_rgb(0_0_0/0.08)]">
          <span class="mb-5 block h-0.5 w-14 bg-brand-bright" aria-hidden="true" />
          <blockquote class="whitespace-pre-line">{{ item.text }}</blockquote>
          <p v-if="item.name" class="mt-auto pt-5 font-serif font-bold text-dark">{{ item.name }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
