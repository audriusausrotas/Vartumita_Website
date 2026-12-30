<script setup lang="ts">
// Kortelės pavadinimas – nuoroda, kurios plotas – visa kortelė (ji turi būti „relative“)
const props = defineProps<{ link: string }>()
const external = computed(() => /^https?:/.test(props.link))
const classes = 'after:absolute after:inset-0'
</script>

<template>
  <NuxtLink v-if="link.startsWith('/')" :to="link" :class="classes"><slot /></NuxtLink>
  <a v-else :href="link" :class="classes" :target="external ? '_blank' : undefined" :rel="external ? 'noopener' : undefined"><slot /></a>
</template>
