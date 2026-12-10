<script setup lang="ts">
// Optimizuotas paveiksliukas iš public/img (generuoja `npm run images`):
// srcset iš kelių webp dydžių + width/height, kad puslapis nešokinėtų kraunantis.
import images from '~/data/images.generated.json'

type ImageName = keyof typeof images

const props = withDefaults(
  defineProps<{
    name: string
    alt: string
    /** Kokio pločio bus paveiksliukas ekrane – pagal tai naršyklė renkasi dydį */
    sizes?: string
    /** Matomi iškart (hero) – kraunami pirmi, ne lazy */
    priority?: boolean
  }>(),
  { sizes: '100vw', priority: false },
)

const meta = computed(() => images[props.name as ImageName])
const largest = computed(() => meta.value?.widths.at(-1))

if (import.meta.dev && !meta.value) console.warn(`[AppImage] nėra paveiksliuko „${props.name}“ – paleiskite npm run images`)

const srcset = computed(() => meta.value?.widths.map((w) => `/img/${props.name}-${w}.webp ${w}w`).join(', '))
</script>

<template>
  <img
    v-if="meta"
    :src="`/img/${name}-${largest}.webp`"
    :srcset="srcset"
    :sizes="sizes"
    :width="meta.width"
    :height="meta.height"
    :alt="alt"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : undefined"
    decoding="async"
  />
</template>
