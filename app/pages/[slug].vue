<script setup lang="ts">
// Visi paslaugų puslapiai (/vartai, /tvoros, …) – vienas šablonas. Struktūra – data/services.ts, tekstai – DB.
import { findService } from '~/data/services'

definePageMeta({
  validate: (route) => !!findService(String(route.params.slug)),
  // Naujas komponentas kiekvienai paslaugai – kad SEO meta ir turinys persikurtų pereinant /vartai → /tvoros
  key: (route) => route.path,
})

const route = useRoute()
const service = findService(String(route.params.slug))!
const k = (key: string) => `service.${service.slug}.${key}`
const { t, list, images } = useContent()
const pictures = (names: string[], section?: string) => images(['service', service.slug, section].filter(Boolean).join('.'), names.map(ownImage))

usePageSeo(`service.${service.slug}`)
</script>

<template>
  <div>
    <PageHero :title="t(k('title'))" />

    <section v-if="service.highlights" class="border-b border-mist py-10">
      <ul class="container-page grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-6">
        <li v-for="h in service.highlights" :key="h.id" class="flex flex-col items-center gap-3 text-center">
          <BaseIcon :name="h.icon" class="h-12 w-14 text-brand-bright" />
          <span class="font-serif text-lg leading-snug font-bold text-dark">{{ t(k(`highlights.${h.id}`)) }}</span>
        </li>
      </ul>
    </section>

    <section v-if="list(k('paragraphs')).length" class="py-16">
      <div class="container-page">
        <MediaBlock :paragraphs="list(k('paragraphs'))" :images="pictures(service.images, 'intro')" :alt="t(k('title'))">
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
          :title="t(k(`sections.${section.id}.title`))"
          :paragraphs="list(k(`sections.${section.id}.paragraphs`))"
          :images="pictures(section.images, section.id)"
          :alt="t(k(`sections.${section.id}.title`))"
          :reverse="i % 2 === 1"
        >
          <BaseButton href="#susisiekti" class="mt-9">{{ t(k('orderButton')) }}</BaseButton>
        </MediaBlock>
      </div>
    </section>
  </div>
</template>
