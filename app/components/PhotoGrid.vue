<script setup lang="ts">
// Nuotraukos: vienodi kvadratai, natūralių proporcijų stulpeliai (masonry) arba slenkama juosta (strip); paspaudus – per visą ekraną
withDefaults(defineProps<{ items: { src: string; alt: string }[]; look?: string }>(), { look: 'grid' })
const openIndex = ref<number | null>(null)
</script>

<template>
  <div>
    <ul v-if="look === 'masonry'" class="columns-2 gap-3 lg:columns-3">
      <li v-for="(item, i) in items" :key="item.src" class="mb-3 break-inside-avoid">
        <button type="button" class="group block w-full overflow-hidden bg-mist" :aria-label="`Atidaryti: ${item.alt}`" @click="openIndex = i">
          <AppImage :src="item.src" :alt="item.alt" sizes="(min-width: 1024px) 390px, 50vw" class="h-auto w-full transition-transform duration-200 group-hover:scale-105" />
        </button>
      </li>
    </ul>

    <SlideStrip v-else-if="look === 'strip'" :count="items.length" item-class="w-[85%] sm:w-[calc(50%-12px)]">
      <template #default="{ index }">
        <button type="button" class="block aspect-3/2 w-full overflow-hidden bg-mist" :aria-label="`Atidaryti: ${items[index]!.alt}`" @click="openIndex = index">
          <AppImage :src="items[index]!.src" :alt="items[index]!.alt" sizes="(min-width: 640px) 590px, 85vw" class="size-full object-cover" />
        </button>
      </template>
    </SlideStrip>

    <ul v-else class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      <li v-for="(item, i) in items" :key="item.src">
        <button
          type="button"
          class="group block aspect-square w-full overflow-hidden bg-mist"
          :aria-label="`Atidaryti: ${item.alt}`"
          @click="openIndex = i"
        >
          <AppImage
            :src="item.src"
            :alt="item.alt"
            sizes="(min-width: 1024px) 290px, (min-width: 640px) 33vw, 50vw"
            class="size-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        </button>
      </li>
    </ul>

    <GalleryLightbox v-model="openIndex" :items="items" />
  </div>
</template>
