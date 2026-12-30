<script setup lang="ts">
// Puslapio viršus. Su `image` – didelis blokas su nuotrauka (pradžia, tvorų juosta),
// be jo – tamsi juosta su antrašte (vidiniai puslapiai).
withDefaults(
  defineProps<{
    title: string
    /** /img/… arba /media/… */
    image?: string
    as?: 'h1' | 'h2'
    /** Pirmas ekrane – nuotrauką krauti iškart */
    priority?: boolean
  }>(),
  { as: 'h1', priority: false },
)
</script>

<template>
  <section
    :class="[
      'relative isolate overflow-hidden bg-dark text-white',
      image ? 'py-32 sm:py-40' : 'py-12 sm:py-14',
    ]"
  >
    <template v-if="image">
      <AppImage :src="image" alt="" :priority="priority" class="absolute inset-0 -z-10 size-full object-cover" />
      <div class="absolute inset-0 -z-10 bg-black/50" />
    </template>

    <div class="container-page text-center">
      <span v-if="image" class="mx-auto mb-8 block h-0.5 w-16 bg-white" aria-hidden="true" />
      <component
        :is="as"
        :class="[
          'mx-auto max-w-5xl',
          image ? 'text-4xl leading-snug font-bold sm:text-5xl sm:leading-[1.6]' : 'text-4xl leading-tight sm:text-5xl',
        ]"
      >
        {{ title }}
      </component>
      <div v-if="$slots.default" class="mt-9 flex flex-wrap justify-center gap-4">
        <slot />
      </div>
    </div>
  </section>
</template>
