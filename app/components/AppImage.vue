<script setup lang="ts">
// Optimizuotas paveiksliukas: srcset iš kelių dydžių + width/height, kad puslapis nešokinėtų kraunantis.
// Svetainės nuotraukos – iš public/img (generuoja `npm run images`), įkeltos Platformoje – /media/… (server/routes/media).
import images from '~/data/images.generated.json'

const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    /** Kokio pločio bus paveiksliukas ekrane – pagal tai naršyklė renkasi dydį */
    sizes?: string
    /** Matomi iškart (hero) – kraunami pirmi, ne lazy */
    priority?: boolean
  }>(),
  { sizes: '100vw', priority: false },
)

const picture = computed(() => {
  const media = props.src.match(/^\/media\/[a-z0-9]+-(\d+)x(\d+)\.jpg$/)
  if (media) {
    const [width, height] = [Number(media[1]), Number(media[2])]
    const srcset = [480, 960].filter((w) => w < width).map((w) => `${props.src}?w=${w} ${w}w`)
    return { src: props.src, width, height, srcset: [...srcset, `${props.src} ${width}w`].join(', ') }
  }
  const name = props.src.match(/^\/img\/(.+)-\d+\.webp$/)?.[1] ?? ''
  const own = (images as Record<string, { width: number; height: number; widths: number[] }>)[name]
  if (!own) {
    if (import.meta.dev) console.warn(`[AppImage] nėra paveiksliuko „${props.src}“ – paleiskite npm run images`)
    return null
  }
  return {
    src: `/img/${name}-${own.widths.at(-1)}.webp`,
    width: own.width,
    height: own.height,
    srcset: own.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', '),
  }
})
</script>

<template>
  <img
    v-if="picture"
    :src="picture.src"
    :srcset="picture.srcset"
    :sizes="sizes"
    :width="picture.width"
    :height="picture.height"
    :alt="alt"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : undefined"
    decoding="async"
  />
</template>
