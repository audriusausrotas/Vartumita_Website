<script setup lang="ts">
// Vienas mygtukas visai svetainei: vidinė nuoroda (to), išorinė / tel: / mailto: (href) arba <button>.
const props = withDefaults(
  defineProps<{
    to?: string
    href?: string
    variant?: 'primary' | 'outline' | 'light'
    size?: 'md' | 'lg'
  }>(),
  { variant: 'outline', size: 'md' },
)

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark border-brand hover:border-brand-dark',
  outline: 'border-dark/70 text-dark hover:bg-dark hover:text-white',
  light: 'border-white text-white hover:bg-white hover:text-dark',
}
const sizes = { md: 'px-7 py-2.5 text-sm', lg: 'px-9 py-3.5 text-base' }

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 border-2 font-semibold transition-colors',
  variants[props.variant],
  sizes[props.size],
])
const external = computed(() => !!props.href && /^https?:/.test(props.href))
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes"><slot /></NuxtLink>
  <a
    v-else-if="href"
    :href="href"
    :class="classes"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
  >
    <slot />
  </a>
  <button v-else type="button" :class="classes"><slot /></button>
</template>
