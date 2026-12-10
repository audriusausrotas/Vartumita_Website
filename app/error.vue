<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
// Tekstų iš DB nėra (DB nepasiekiama) – be antraštės / footer'io, kad nebūtų tuščių laukų
const hasContent = computed(() => !!useNuxtData('site-content').data.value)
const title = computed(() => (notFound.value ? 'Puslapis nerastas' : hasContent.value ? 'Įvyko klaida' : 'Svetainė laikinai nepasiekiama'))

useSeoMeta({ title: () => `${title.value} | Vartumita`, robots: 'noindex' })
</script>

<template>
  <NuxtLayout v-if="hasContent">
    <PageHero :title="title">
      <BaseButton variant="light" @click="clearError({ redirect: '/' })">Į pradinį puslapį</BaseButton>
    </PageHero>
  </NuxtLayout>
  <main v-else class="grid min-h-dvh place-items-center bg-dark px-5 text-center text-white">
    <div>
      <h1 class="text-3xl">{{ title }}</h1>
      <p class="mt-4 text-white/80">Pabandykite po kelių minučių.</p>
    </div>
  </main>
</template>
