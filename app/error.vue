<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)

useSeoMeta({ title: notFound.value ? 'Puslapis nerastas | Vartumita, UAB' : 'Klaida | Vartumita, UAB', robots: 'noindex' })
</script>

<template>
  <NuxtLayout>
    <PageHero :title="notFound ? 'Puslapis nerastas' : 'Įvyko klaida'">
      <BaseButton variant="light" @click="clearError({ redirect: '/' })">Į pradinį puslapį</BaseButton>
    </PageHero>
  </NuxtLayout>
</template>
