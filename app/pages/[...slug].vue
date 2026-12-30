<script setup lang="ts">
// Visi puslapiai: blokai iš svetaine/puslapiai.ts arba Platformos (klientui pakeitus ar sukūrus naują puslapį)
import type { Component } from 'vue'

// Naujas komponentas kiekvienam puslapiui – kad SEO ir turinys persikurtų pereinant /vartai → /tvoros
definePageMeta({ key: (route) => route.path })

const components = Object.fromEntries(
  Object.entries(import.meta.glob<Component>('../blokai/*.vue', { eager: true, import: 'default' })).map(([file, component]) => [file.slice('../blokai/'.length, -'.vue'.length), component]),
)

const route = useRoute()
const path = route.path.replace(/(.)\/+$/, '$1')
const { data: page, error } = await useFetch('/api/page', { key: `page:${path}`, query: { path, perziura: usePreviewToken() } })
if (!page.value) {
  const statusCode = error.value?.statusCode ?? 500
  throw createError({ statusCode, message: statusCode === 404 ? 'Puslapis nerastas' : 'Klaida', fatal: import.meta.client })
}

usePageSeo(() => page.value)

const pageTitle = computed(() => page.value?.blocks.find((b) => b.type === 'virsus')?.data.title ?? page.value?.title)
// po balto teksto ar kortelių einantis toks pat blokas neturi antro tarpo
const spaced = (i: number) => {
  const block = page.value?.blocks[i]
  return !!block && ['tekstas', 'korteles'].includes(block.type) && block.data.background === 'white'
}
</script>

<template>
  <div>
    <ArticleHead v-if="page?.article" :page="page" />
    <component
      :is="components[block.type]"
      v-for="(block, i) in page?.blocks"
      :key="block.id"
      v-bind="{ ...block.data, ...(block.type === 'virsus' && { first: i === 0 && !page?.article }), ...(spaced(i) && { tight: spaced(i - 1) }), ...(['tekstas-foto', 'nuotraukos'].includes(block.type) && { pageTitle }), ...(block.type === 'straipsniai' && { articles: page?.articles }) }"
      :data-blokas="block.id"
    />
    <p v-if="page?.article" class="container-page pt-4 pb-20 text-center">
      <BaseButton link="/straipsniai">Visi straipsniai</BaseButton>
    </p>
  </div>
</template>
