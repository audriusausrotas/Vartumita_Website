<script setup lang="ts">
import type { RichNode, SiteImage } from '../svetaine/tipai'

const props = defineProps<{
  look: string
  title: string
  text: RichNode[]
  images: SiteImage[]
  side: string
  background: string
  contactLine: boolean
  button: string
  link: string
  anchor: string
  pageTitle?: string
}>()
const colors = useBackground(() => props.background)
</script>

<template>
  <section :id="anchor || undefined" class="py-16" v-bind="colors">
    <div class="container-page">
      <MediaBlock :look="look" :title="title" :text="text" :images="images" :alt="title || pageTitle || ''" :reverse="side === 'left'">
        <ContactLine v-if="contactLine" class="mt-6" />
        <BaseButton v-if="button && link" :link="link" class="mt-9">{{ button }}</BaseButton>
      </MediaBlock>
    </div>
  </section>
</template>
