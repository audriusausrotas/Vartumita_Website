<script setup lang="ts">
import type { IconName } from '../data/icons'
import type { RichNode } from '../svetaine/tipai'

const props = defineProps<{
  eyebrow: string
  title: string
  text: RichNode[]
  contactLine: boolean
  perRow: string
  background: string
  button: string
  items: { title: string; icon: IconName; text: string; link: string }[]
  tight?: boolean
}>()
const heading = computed(() => !!(props.eyebrow || props.title || props.text.length || props.contactLine))
</script>

<template>
  <section :class="[heading ? 'py-20' : 'py-16', tight ? 'pt-0' : '', background === 'mist' ? 'bg-mist' : '']">
    <div class="container-page">
      <SectionHeading v-if="heading" :eyebrow="eyebrow" :title="title">
        <template v-if="text.length || contactLine" #default>
          <RichText v-if="text.length" :nodes="text" class="mx-auto max-w-xl" />
          <ContactLine v-if="contactLine" class="mx-auto mt-1 max-w-xl" />
        </template>
      </SectionHeading>
      <div :class="['grid gap-6 sm:grid-cols-2', perRow === '4' ? 'lg:grid-cols-4' : 'lg:grid-cols-3']">
        <ServiceCard v-for="(card, i) in items" :key="i" v-bind="card" :cta="button" :heading-level="title ? 'h3' : 'h2'" />
      </div>
    </div>
  </section>
</template>
