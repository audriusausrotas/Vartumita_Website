<script setup lang="ts">
import { galleryCategories, galleryImages, type GalleryItem } from '~/data/gallery'

// Kategorijų pavadinimai – DB (gallery.categories.<id>); jie ir nuotraukų aprašymai (alt)
const { t } = useContent()
const categoryTitle = (id: string) => t(`gallery.categories.${id}`)
const galleryItems = computed<GalleryItem[]>(() => galleryImages.map((img) => ({ ...img, alt: categoryTitle(img.category) })))

const active = ref<string>('visi')
const items = computed(() =>
  active.value === 'visi' ? galleryItems.value : galleryItems.value.filter((i) => i.category === active.value),
)
const openIndex = ref<number | null>(null)

const filters = computed(() =>
  [
    { id: 'visi', title: t('gallery.allLabel'), count: galleryImages.length },
    ...galleryCategories.map((c) => ({
      id: c.id,
      title: categoryTitle(c.id),
      count: galleryImages.filter((i) => i.category === c.id).length,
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
          'border-2 px-4 py-2 text-sm font-semibold transition-colors',
          active === f.id ? 'border-brand bg-brand text-white' : 'border-mist bg-white hover:border-brand',
        ]"
        @click="active = f.id"
      >
        {{ f.title }} <span class="font-normal">({{ f.count }})</span>
      </button>
    </div>

    <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      <li v-for="(item, i) in items" :key="item.name">
        <button
          type="button"
          class="group block aspect-square w-full overflow-hidden bg-mist"
          :aria-label="`Atidaryti: ${item.alt}`"
          @click="openIndex = i"
        >
          <AppImage
            :name="item.name"
            :alt="item.alt"
            sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw"
            class="size-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        </button>
      </li>
    </ul>

    <GalleryLightbox v-model="openIndex" :items="items" />
  </div>
</template>
