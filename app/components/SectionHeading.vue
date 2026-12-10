<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Mažas raudonas užrašas virš antraštės */
    eyebrow?: string
    title: string
    as?: 'h1' | 'h2'
    align?: 'center' | 'left'
  }>(),
  { as: 'h2', align: 'center' },
)
</script>

<template>
  <header :class="['mb-10 max-w-3xl', align === 'center' ? 'mx-auto text-center' : '']">
    <p v-if="eyebrow" class="mb-3 font-serif text-sm font-bold text-brand">{{ eyebrow }}</p>
    <component :is="as" class="text-3xl leading-tight font-bold text-dark sm:text-4xl">{{ title }}</component>
    <div v-if="$slots.default" class="mt-5 leading-relaxed text-ink/90">
      <slot />
    </div>
  </header>
</template>
