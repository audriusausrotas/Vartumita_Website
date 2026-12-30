<script setup lang="ts">
// Meniu punktas; be nuorodos – tik užrašas virš išsiskleidžiančių punktų
defineProps<{ link: string; exactActiveClass: string }>()
</script>

<template>
  <NuxtLink v-if="link" :to="link" :exact-active-class="exactActiveClass"><slot /></NuxtLink>
  <span v-else tabindex="0"><slot /></span>
</template>
