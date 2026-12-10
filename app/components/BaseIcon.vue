<script setup lang="ts">
import { icons, type IconName } from '~/data/icons'

const props = defineProps<{ name: IconName }>()
const icon = computed(() => icons[props.name])
</script>

<template>
  <!-- Ikonų turinys – mūsų pačių statiniai SVG (data/icons.ts), ne vartotojo tekstas -->
  <svg :viewBox="icon.viewBox" fill="currentColor" aria-hidden="true" focusable="false" v-html="icon.body" />
</template>
