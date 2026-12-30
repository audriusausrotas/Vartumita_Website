<script setup lang="ts">
// Vienas mygtukas visai svetainei: vidinė nuoroda (to), išorinė / tel: / mailto: (href) arba <button>.
const props = withDefaults(
  defineProps<{
    to?: string
    href?: string
    variant?: 'primary' | 'outline' | 'light'
  }>(),
  { variant: 'outline' },
)

// Dydis ir spalvos užvedus – kaip senoje vartumita.lt
const variants = {
  primary: 'border-brand-bright bg-brand-bright text-white hover:border-white hover:bg-white hover:text-dark',
  outline: 'border-dark text-dark hover:border-brand-bright hover:bg-brand-bright hover:text-white',
  light: 'border-white text-white hover:bg-white hover:text-dark',
}

const classes = computed(() => [
  'inline-flex min-h-13.5 min-w-50 items-center justify-center gap-2 border px-8 py-3 text-center text-[17px] leading-tight font-bold transition-colors duration-200',
  variants[props.variant],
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
