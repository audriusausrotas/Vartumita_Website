<script setup lang="ts">
// Google žemėlapis kraunamas tik paspaudus arba sutikus slapukų juostoje: iki tol – jokių Google slapukų ir lėto iframe,
// todėl svetainei slapukų juosta nebūtina.
const props = defineProps<{ query: string; label: string }>()

const { allowed } = useCookieConsent()
const clicked = ref(false)
const loaded = computed(() => clicked.value || allowed.value)
const q = encodeURIComponent(props.query)
const embedSrc = `https://www.google.com/maps?q=${q}&z=15&output=embed`
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${q}`
</script>

<template>
  <div class="relative h-80 w-full bg-mist sm:h-96">
    <iframe
      v-if="loaded"
      :src="embedSrc"
      :title="`Žemėlapis: ${label}`"
      class="size-full border-0"
      loading="lazy"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    />
    <div v-else class="flex size-full flex-col items-center justify-center gap-4 px-5 text-center">
      <BaseIcon name="pin" class="size-12 text-brand-bright" />
      <p class="font-semibold text-dark">{{ label }}</p>
      <div class="flex flex-wrap justify-center gap-3">
        <BaseButton variant="primary" @click="clicked = true">Rodyti žemėlapį</BaseButton>
        <BaseButton :link="mapsHref">Atidaryti Google Maps</BaseButton>
      </div>
    </div>
  </div>
</template>
