<script setup lang="ts">
// Nuotraukų tinklelis; paspaudus – per visą ekraną
defineProps<{ items: { src: string; alt: string }[] }>()
const openIndex = ref<number | null>(null)
</script>

<template>
  <div>
    <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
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
