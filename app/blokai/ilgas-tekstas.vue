<script setup lang="ts">
import type { RichNode } from '../svetaine/tipai'

defineProps<{ text: RichNode[] }>()
</script>

<template>
  <section class="py-10">
    <div class="container-page">
      <RichText :nodes="text" class="mx-auto max-w-3xl" />
    </div>
  </section>
</template>
