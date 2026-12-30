<script setup lang="ts">
// Tekstai – DB (raktai services.*), struktūra – čia
import type { IconName } from '~/data/icons'

usePageSeo('services')
const { t } = useContent()

const cards: { id: string; icon: IconName; to: string }[] = [
  { id: 'vartu-gamyba', icon: 'kiemo-vartai', to: '/vartai' },
  { id: 'automatika', icon: 'automatika', to: '/vartai' },
  { id: 'remontas', icon: 'remontas', to: '/vartai' },
  { id: 'iejimo-varteliai', icon: 'iejimo-varteliai', to: '/iejimo-varteliai' },
  { id: 'tvoros', icon: 'tvoros', to: '/tvoros' },
  { id: 'krovimo-sistemos', icon: 'krovimo-sistemos', to: '/krovimo-sistemos' },
  { id: 'kelio-uztvarai', icon: 'kelio-uztvarai', to: '/kelio-uztvarai' },
  { id: 'domofonai', icon: 'domofonai', to: '/domofonai-ir-elektronines-spynos' },
]
</script>

<template>
  <div>
    <PageHero :title="t('services.title')" />
    <section class="bg-mist py-16">
      <div class="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <ServiceCard
          v-for="card in cards"
          :key="card.id"
          :icon="card.icon"
          :to="card.to"
          :title="t(`services.cards.${card.id}`)"
          :cta="t('common.details', 'Daugiau')"
          heading-level="h2"
        />
      </div>
    </section>
  </div>
</template>
