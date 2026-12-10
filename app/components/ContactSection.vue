<script setup lang="ts">
// Vietoj kontaktų formos – tiesioginis skambutis ir laiškas
import type { IconName } from '~/data/icons'

const site = useSite()
const { t } = useContent()
const channels = computed<{ icon: IconName; label: string; value: string; href: string }[]>(() => [
  { icon: 'phone', label: t('contact.phoneLabel'), value: site.phone, href: site.telHref },
  { icon: 'mail', label: t('contact.emailLabel'), value: site.email, href: site.mailHref },
])
</script>

<template>
  <section id="susisiekti" class="py-20">
    <div class="container-page">
      <div class="flex flex-col items-center">
        <BaseIcon name="kontaktai" class="mb-4 size-10 text-brand-bright" />
        <SectionHeading :eyebrow="t('contact.eyebrow')" :title="t('contact.title')" class="mb-0!">
          <p class="whitespace-pre-line">{{ t('contact.text') }}</p>
        </SectionHeading>
      </div>

      <div class="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
        <a
          v-for="item in channels"
          :key="item.icon"
          :href="item.href"
          class="group flex items-center gap-4 border-2 border-mist bg-mist/50 px-6 py-5 transition-colors hover:border-brand"
        >
          <BaseIcon :name="item.icon" class="size-7 shrink-0 text-brand-bright" />
          <span>
            <span class="block text-sm text-ink-muted">{{ item.label }}</span>
            <span class="block text-lg font-bold text-dark group-hover:text-brand">{{ item.value }}</span>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>
