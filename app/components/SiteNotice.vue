<script setup lang="ts">
// Skelbimas svetainės viršuje, pvz. apie šventinį darbo laiką (Platformoje – „Bendri tekstai“); tuščias nerodomas
const { t } = useContent()
const text = computed(() => t('notice.text', ''))
</script>

<template>
  <p v-if="text" class="bg-brand px-5 py-2.5 text-center text-base leading-6 font-bold whitespace-pre-line text-white">{{ text }}</p>
</template>
