<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
// Atidarius neegzistuojantį adresą app.vue nepaleidžiamas, todėl bendri laukai užkraunami ir čia.
// Jų nėra (nebegalioja peržiūra) – be antraštės / footer'io, kad nebūtų tuščių vietų
const hasContent = !!(await useSiteLoad()).data.value
if (hasContent) useSiteHead()
const title = computed(() => (notFound.value ? 'Puslapis nerastas' : hasContent ? 'Įvyko klaida' : 'Peržiūra nebegalioja'))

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
      <p class="mt-4 text-white/80">Atnaujinkite redaktoriaus langą.</p>
    </div>
  </main>
</template>
