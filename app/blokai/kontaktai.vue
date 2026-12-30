<script setup lang="ts">
import type { IconName } from '../data/icons'

const props = defineProps<{ phoneLabel: string; emailLabel: string; addressLabel: string; hours: string; hoursLabel: string }>()
const site = useSite()

const items = computed<{ icon: IconName; label: string; value: string; href?: string }[]>(() =>
  [
    { icon: 'phone' as const, label: props.phoneLabel, value: site.phone, href: site.telHref },
    { icon: 'mail' as const, label: props.emailLabel, value: site.email, href: site.mailHref },
    {
      icon: 'pin' as const,
      label: props.addressLabel,
      value: [site.address.street + (site.address.district ? ` (${site.address.district})` : ''), site.address.city]
        .filter((part) => part.trim())
        .join(', '),
    },
  ].filter((item) => item.value),
)
</script>

<template>
  <section class="py-16">
    <ul class="container-page grid gap-10 text-center sm:grid-cols-3">
      <li v-for="item in items" :key="item.icon" class="flex flex-col items-center gap-3">
        <BaseIcon :name="item.icon" class="size-10 text-brand-bright" />
        <span class="text-base text-ink-muted">{{ item.label }}</span>
        <a v-if="item.href" :href="item.href" class="text-xl font-bold text-dark transition-colors hover:text-brand-bright">{{ item.value }}</a>
        <span v-else class="text-xl font-bold text-dark">{{ item.value }}</span>
      </li>
    </ul>
    <p v-if="hours" class="container-page mt-12 text-center whitespace-pre-line"><strong class="block text-dark">{{ hoursLabel }}</strong>{{ hours }}</p>
  </section>
</template>
