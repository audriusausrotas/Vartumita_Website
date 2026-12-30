<script setup lang="ts">
import type { SiteImage } from '../svetaine/tipai'

defineProps<{ title: string; image: SiteImage[]; button: string; link: string; first?: boolean }>()
</script>

<template>
  <PageHero :title="title" :image="image[0]?.src" :as="first ? 'h1' : 'h2'" :priority="first">
    <template v-if="button && link" #default>
      <BaseButton :link="link" variant="primary">{{ button }}</BaseButton>
    </template>
  </PageHero>
</template>
