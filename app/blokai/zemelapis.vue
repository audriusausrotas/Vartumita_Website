<script setup lang="ts">
const site = useSite()
</script>

<template>
  <!-- vienas elementas ir be adreso – kad redaktoriaus peržiūra blokui turėtų ką pažymėti -->
  <div><MapEmbed v-if="site.mapQuery" :query="site.mapQuery" :label="site.fullAddress" /></div>
</template>
