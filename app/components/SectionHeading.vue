<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Mažas raudonas užrašas virš antraštės */
    eyebrow?: string
    title?: string
    as?: 'h1' | 'h2'
    align?: 'center' | 'left'
  }>(),
  { as: 'h2', align: 'center' },
)
</script>

<template>
  <header :class="['mb-12 max-w-4xl', align === 'center' ? 'mx-auto text-center' : '']">
    <p v-if="eyebrow" class="mb-4 font-serif text-lg font-bold text-brand-bright">{{ eyebrow }}</p>
    <component :is="as" v-if="title" class="text-3xl leading-snug font-bold text-dark sm:text-[38px]">{{ title }}</component>
    <div v-if="$slots.default" class="mt-7">
      <slot />
    </div>
  </header>
</template>
