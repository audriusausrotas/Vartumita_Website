<script setup lang="ts">
import { galleryCategories, type GalleryItem } from '~/data/gallery'
import type { SiteImage } from '../svetaine/tipai'

// Kategorijų pavadinimai – bendri laukai (gallery.categories.<id>); jie ir nuotraukų aprašymai (alt)
const props = defineProps<{ images: SiteImage[] }>()
const { t } = useContent()
const categoryTitle = (id: string) => t(`gallery.categories.${id}`)
const galleryItems = computed<GalleryItem[]>(() =>
  props.images.map(({ src, alt, category = '' }) => ({ src, category, alt: alt || categoryTitle(category) })),
)

const active = ref<string>('visi')
const items = computed(() =>
  active.value === 'visi' ? galleryItems.value : galleryItems.value.filter((i) => i.category === active.value),
)

const filters = computed(() =>
  [
    { id: 'visi', title: t('gallery.allLabel'), count: galleryItems.value.length },
    ...galleryCategories.map((c) => ({
      id: c.id,
      title: categoryTitle(c.id),
      count: galleryItems.value.filter((i) => i.category === c.id).length,
    })),
  ].filter((f) => f.count > 0),
)
</script>

<template>
  <div>
    <div class="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Kategorijos">
      <button
        v-for="f in filters"
        :key="f.id"
        type="button"
        :aria-pressed="active === f.id"
        :class="[
          'min-h-11 border px-5 py-2 text-base font-bold transition-colors',
          active === f.id ? 'border-brand-bright bg-brand-bright text-white' : 'border-dark bg-white text-dark hover:border-brand-bright hover:bg-brand-bright hover:text-white',
        ]"
        @click="active = f.id"
      >
        {{ f.title }} <span class="font-normal">({{ f.count }})</span>
      </button>
    </div>

    <!-- pasikeitus kategorijai – atidaryta nuotrauka užsidaro -->
    <PhotoGrid :key="active" :items="items" />
  </div>
</template>
