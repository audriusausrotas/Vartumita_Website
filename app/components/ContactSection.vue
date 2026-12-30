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
        <BaseIcon name="kontaktai" class="mb-4 size-12 text-brand-bright" />
        <SectionHeading :eyebrow="t('contact.eyebrow')" :title="t('contact.title')" class="mb-0!">
          <p class="whitespace-pre-line">{{ t('contact.text') }}</p>
        </SectionHeading>
      </div>

      <div class="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
        <a
          v-for="item in channels"
          :key="item.icon"
          :href="item.href"
          class="group flex items-center gap-5 border border-dark/20 bg-white px-7 py-6 transition-colors duration-200 hover:border-brand-bright hover:bg-brand-bright"
        >
          <BaseIcon :name="item.icon" class="size-8 shrink-0 text-brand-bright transition-colors duration-200 group-hover:text-white" />
          <span>
            <span class="block text-base leading-6 text-ink-muted transition-colors duration-200 group-hover:text-white">{{ item.label }}</span>
            <span class="block text-xl font-bold text-dark transition-colors duration-200 group-hover:text-white">{{ item.value }}</span>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>
