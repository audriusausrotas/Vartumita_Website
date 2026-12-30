<script setup lang="ts">
import type { IconName } from '../data/icons'
import type { RichNode } from '../svetaine/tipai'

const props = defineProps<{
  look: string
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
const colors = useBackground(() => props.background)
</script>

<template>
  <section :class="[heading ? 'py-20' : 'py-16', tight ? 'pt-0' : '']" v-bind="colors">
    <div class="container-page">
      <SectionHeading v-if="heading" :eyebrow="eyebrow" :title="title">
        <template v-if="text.length || contactLine" #default>
          <RichText v-if="text.length" :nodes="text" class="mx-auto max-w-xl" />
          <ContactLine v-if="contactLine" class="mx-auto mt-1 max-w-xl" />
        </template>
      </SectionHeading>
      <!-- eilutės: ikona kairėje, visa eilutė – nuoroda -->
      <ul v-if="look === 'rows'" class="grid gap-x-14 lg:grid-cols-2">
        <li v-for="(card, i) in items" :key="i" class="group relative flex items-start gap-6 border-b border-dark/20 py-7">
          <BaseIcon :name="card.icon" class="mt-1 h-10 w-12 shrink-0 text-brand-bright" />
          <div class="min-w-0 flex-1">
            <component :is="title ? 'h3' : 'h2'" class="text-xl leading-snug font-bold text-dark">
              <CardLink v-if="card.link" :link="card.link">{{ card.title }}</CardLink>
              <template v-else>{{ card.title }}</template>
            </component>
            <p v-if="card.text" class="mt-1 leading-7 whitespace-pre-line">{{ card.text }}</p>
          </div>
          <BaseIcon v-if="card.link" name="arrow-right" class="mt-1 size-6 shrink-0 text-brand-bright transition-transform group-hover:translate-x-1" />
        </li>
      </ul>

      <!-- sunumeruota: žingsniai ar privalumai -->
      <ol v-else-if="look === 'numbers'" :class="['grid gap-x-10 gap-y-12 sm:grid-cols-2', perRow === '4' ? 'lg:grid-cols-4' : 'lg:grid-cols-3']">
        <li v-for="(card, i) in items" :key="i" class="group relative border-t-2 border-brand-bright pt-6">
          <span class="font-serif text-5xl leading-none font-bold text-brand-bright" aria-hidden="true">{{ i + 1 }}</span>
          <component :is="title ? 'h3' : 'h2'" class="mt-4 text-xl leading-snug font-bold text-dark">
            <CardLink v-if="card.link" :link="card.link">{{ card.title }}</CardLink>
            <template v-else>{{ card.title }}</template>
          </component>
          <p v-if="card.text" class="mt-2 leading-7 whitespace-pre-line">{{ card.text }}</p>
        </li>
      </ol>

      <!-- spalvotos plytelės -->
      <ul v-else-if="look === 'tiles'" :class="['grid gap-3 sm:grid-cols-2', perRow === '4' ? 'lg:grid-cols-4' : 'lg:grid-cols-3']">
        <li v-for="(card, i) in items" :key="i" class="group relative flex min-h-56 flex-col bg-[#3a3b40] p-7 text-white transition-colors hover:bg-(--accent,#ff3a22)">
          <BaseIcon :name="card.icon" class="h-11 w-14 self-start" />
          <component :is="title ? 'h3' : 'h2'" class="mt-auto pt-8 text-xl leading-snug font-bold">
            <CardLink v-if="card.link" :link="card.link">{{ card.title }}</CardLink>
            <template v-else>{{ card.title }}</template>
          </component>
          <p v-if="card.text" class="mt-2 leading-7 whitespace-pre-line text-white/85">{{ card.text }}</p>
        </li>
      </ul>

      <div v-else :class="['grid gap-6 sm:grid-cols-2', perRow === '4' ? 'lg:grid-cols-4' : 'lg:grid-cols-3']">
        <ServiceCard v-for="(card, i) in items" :key="i" v-bind="card" :cta="button" :heading-level="title ? 'h3' : 'h2'" />
      </div>
    </div>
  </section>
</template>
