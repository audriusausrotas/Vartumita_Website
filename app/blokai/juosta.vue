<script setup lang="ts">
defineProps<{ title: string; text: string; button: string; link: string }>()
</script>

<template>
  <section class="bg-dark py-14 text-white">
    <div class="container-page flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
      <div class="max-w-3xl">
        <h2 class="text-[28px] leading-snug font-bold sm:text-[32px]">{{ title }}</h2>
        <p v-if="text" class="mt-3 whitespace-pre-line">{{ text }}</p>
      </div>
      <BaseButton v-if="button && link" :link="link" variant="primary" class="shrink-0">{{ button }}</BaseButton>
    </div>
  </section>
</template>
