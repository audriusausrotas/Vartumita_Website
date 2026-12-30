<script setup lang="ts">
defineProps<{ items: { title: string; icon: string }[] }>()
</script>

<template>
  <section class="border-b border-mist py-10">
    <ul class="container-page grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-6">
      <li v-for="(item, i) in items" :key="i" class="flex flex-col items-center gap-3 text-center">
        <BlockIcon :svg="item.icon" class="h-12 w-14 text-brand-bright" />
        <span class="font-serif text-lg leading-snug font-bold text-dark">{{ item.title }}</span>
      </li>
    </ul>
  </section>
</template>
