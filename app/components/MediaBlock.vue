<script setup lang="ts">
import type { RichNode, SiteImage } from '../svetaine/tipai'

// Tekstas ir nuotraukos: dviem stulpeliais, tekstas ant nuotraukos krašto (panel) arba nuotrauka per visą plotį, o tekstas po ja (wide).
// `reverse` – nuotraukos kairėje.
const props = withDefaults(
  defineProps<{
    title?: string
    text: RichNode[]
    images: SiteImage[]
    alt: string
    reverse?: boolean
    look?: string
  }>(),
  { reverse: false, look: 'split' },
)
const altOf = (i: number) => props.images[i]?.alt || `${props.alt} – nuotrauka ${i + 1}`
const rest = computed(() => props.images.slice(1))
</script>

<template>
  <div v-if="look === 'panel' && images[0]">
    <div :class="['lg:flex lg:items-center', reverse ? '' : 'lg:flex-row-reverse']">
      <AppImage :src="images[0].src" :alt="altOf(0)" sizes="(min-width: 1024px) 800px, 100vw" class="aspect-4/3 w-full object-cover lg:w-2/3" />
      <div :class="['paper relative mx-4 -mt-16 p-7 shadow-[0_2px_24px_rgb(0_0_0/0.12)] sm:p-10 lg:mx-0 lg:mt-0 lg:w-5/12', reverse ? 'lg:-ml-[8.333%]' : 'lg:-mr-[8.333%]']">
        <template v-if="title">
          <h2 class="text-[28px] leading-snug font-bold text-dark sm:text-[32px]">{{ title }}</h2>
          <span class="my-6 block h-0.5 w-14 bg-brand-bright" aria-hidden="true" />
        </template>
        <RichText :nodes="text" />
        <slot />
      </div>
    </div>
    <div v-if="rest.length" class="mt-6 grid gap-4 sm:grid-cols-3">
      <AppImage v-for="(img, i) in rest" :key="img.src" :src="img.src" :alt="altOf(i + 1)" sizes="(min-width: 640px) 33vw, 100vw" class="aspect-4/3 w-full object-cover" />
    </div>
  </div>

  <div v-else-if="look === 'wide' && images[0]">
    <AppImage :src="images[0].src" :alt="altOf(0)" sizes="(min-width: 1250px) 1186px, 100vw" class="aspect-3/2 w-full object-cover sm:aspect-21/9" />
    <div v-if="rest.length" class="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
      <AppImage v-for="(img, i) in rest" :key="img.src" :src="img.src" :alt="altOf(i + 1)" sizes="(min-width: 640px) 33vw, 50vw" class="aspect-4/3 w-full object-cover" />
    </div>
    <div :class="['mt-10 grid gap-x-16 gap-y-6', title ? 'lg:grid-cols-[1fr_2fr]' : '']">
      <h2 v-if="title" class="text-[28px] leading-snug font-bold text-dark sm:text-[32px]">{{ title }}</h2>
      <div>
        <RichText :nodes="text" />
        <slot />
      </div>
    </div>
  </div>

  <div v-else class="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
    <div :class="reverse ? 'lg:order-2' : ''">
      <template v-if="title">
        <h2 class="text-[28px] leading-snug font-bold text-dark sm:text-[32px]">{{ title }}</h2>
        <span class="my-6 block h-0.5 w-14 bg-brand-bright" aria-hidden="true" />
      </template>
      <RichText :nodes="text" />
      <slot />
    </div>

    <div :class="['grid gap-4', images.length > 1 ? 'sm:grid-cols-2 lg:grid-cols-1' : '']">
      <AppImage
        v-for="(img, i) in images"
        :key="img.src"
        :src="img.src"
        :alt="img.alt || `${alt} – nuotrauka ${i + 1}`"
        sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
        class="aspect-[4/3] w-full object-cover shadow-md"
      />
    </div>
  </div>
</template>
