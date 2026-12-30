<script setup lang="ts">
import type { RichNode, SiteImage } from '../svetaine/tipai'

defineProps<{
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
</script>

<template>
  <section :id="anchor || undefined" :class="['py-16', background === 'mist' ? 'bg-mist' : '']">
    <div class="container-page">
      <MediaBlock :title="title" :text="text" :images="images" :alt="title || pageTitle || ''" :reverse="side === 'left'">
        <ContactLine v-if="contactLine" class="mt-6" />
        <BaseButton v-if="button && link" :link="link" class="mt-9">{{ button }}</BaseButton>
      </MediaBlock>
    </div>
  </section>
</template>
