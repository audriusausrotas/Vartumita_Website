<script setup lang="ts">
// Kliento bloke pasirinkta ikona
defineProps<{ svg: string }>()
</script>

<template>
  <!-- Piešinys – mūsų pačių statinis SVG (data/blockIcons.ts), ne vartotojo tekstas -->
  <span class="block [&>svg]:size-full" aria-hidden="true" v-html="svg" />
</template>
