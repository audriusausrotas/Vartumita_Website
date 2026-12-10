<script setup lang="ts">
// Visi paslaugų puslapiai (/vartai, /tvoros, …) – vienas šablonas, turinys iš data/services.ts
import { findService } from '~/data/services'

definePageMeta({
  validate: (route) => !!findService(String(route.params.slug)),
  // Naujas komponentas kiekvienai paslaugai – kad SEO meta ir turinys persikurtų pereinant /vartai → /tvoros
  key: (route) => route.path,
})

const route = useRoute()
const service = computed(() => findService(String(route.params.slug))!)

usePageSeo(service.value.seo)
</script>

<template>
  <div>
    <PageHero :title="service.title" />

    <section v-if="service.highlights" class="border-b border-mist py-10">
      <ul class="container-page grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
        <li v-for="h in service.highlights" :key="h.title" class="flex flex-col items-center gap-3 text-center">
          <BaseIcon :name="h.icon" class="h-10 w-12 text-brand-bright" />
          <span class="font-serif text-sm leading-snug font-bold text-dark">{{ h.title }}</span>
        </li>
      </ul>
    </section>

    <section v-if="service.paragraphs.length" class="py-16">
      <div class="container-page">
        <MediaBlock :paragraphs="service.paragraphs" :images="service.images" :alt="service.title">
          <ContactLine class="mt-6" />
        </MediaBlock>
      </div>
    </section>

    <section
      v-for="(section, i) in service.sections"
      :id="section.id"
      :key="section.id"
      :class="['py-16', i % 2 ? 'bg-mist' : '']"
    >
      <div class="container-page">
        <MediaBlock
          :title="section.title"
          :paragraphs="section.paragraphs"
          :images="section.images"
          :alt="section.title"
          :reverse="i % 2 === 1"
        >
          <BaseButton href="#susisiekti" class="mt-8 min-w-40">Užsakyti</BaseButton>
        </MediaBlock>
      </div>
    </section>
  </div>
</template>
