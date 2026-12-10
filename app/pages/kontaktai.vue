<script setup lang="ts">
import type { IconName } from '~/data/icons'

definePageMeta({ contactSection: false })

usePageSeo('contacts')
const site = useSite()
const { t } = useContent()

const items = computed<{ icon: IconName; label: string; value: string; href?: string }[]>(() =>
  [
    { icon: 'phone' as const, label: t('contacts.phoneLabel'), value: site.phone, href: site.telHref },
    { icon: 'mail' as const, label: t('contacts.emailLabel'), value: site.email, href: site.mailHref },
    {
      icon: 'pin' as const,
      label: t('contacts.addressLabel'),
      value: [site.address.street + (site.address.district ? ` (${site.address.district})` : ''), site.address.city]
        .filter((part) => part.trim())
        .join(', '),
    },
  ].filter((item) => item.value),
)
</script>

<template>
  <div>
    <PageHero :title="site.name" />

    <section class="py-16">
      <ul class="container-page grid gap-10 text-center sm:grid-cols-3">
        <li v-for="item in items" :key="item.icon" class="flex flex-col items-center gap-3">
          <BaseIcon :name="item.icon" class="size-8 text-brand-bright" />
          <span class="text-sm text-ink-muted">{{ item.label }}</span>
          <a v-if="item.href" :href="item.href" class="text-lg font-bold text-dark hover:text-brand">{{ item.value }}</a>
          <span v-else class="text-lg font-bold text-dark">{{ item.value }}</span>
        </li>
      </ul>
    </section>

    <!-- Rekvizitai – footer'yje, čia nekartojam -->
    <MapEmbed v-if="site.mapQuery" :query="site.mapQuery" :label="site.fullAddress" />
  </div>
</template>
