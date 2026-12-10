<script setup lang="ts">
// Tekstai – DB (raktai home.*), struktūra (ikonos, nuorodos) – čia
import type { IconName } from '~/data/icons'

usePageSeo('home')
const { t, list } = useContent()

const gateCards: { id: string; icon: IconName; to: string }[] = [
  { id: 'garazo-vartai', icon: 'garazo-vartai', to: '/vartai#garazo-vartai' },
  { id: 'kiemo-vartai', icon: 'kiemo-vartai', to: '/vartai#kiemo-vartai' },
  { id: 'pramoniniai-vartai', icon: 'pramoniniai-vartai', to: '/vartai' },
  { id: 'greitaeigiai-vartai', icon: 'greitaeigiai-vartai', to: '/vartai' },
  { id: 'krovimo-sistemos', icon: 'krovimo-sistemos', to: '/krovimo-sistemos' },
  { id: 'iejimo-varteliai', icon: 'iejimo-varteliai', to: '/iejimo-varteliai' },
]

const serviceCards: { id: string; icon: IconName; to: string }[] = [
  { id: 'automatika', icon: 'automatika', to: '/vartai' },
  { id: 'krovimo-sistemos', icon: 'krovimo-sistemos', to: '/krovimo-sistemos' },
  { id: 'kelio-uztvarai', icon: 'kelio-uztvarai', to: '/kelio-uztvarai' },
  { id: 'domofonai', icon: 'domofonai', to: '/domofonai-ir-elektronines-spynos' },
]
</script>

<template>
  <div>
    <PageHero :title="t('home.hero.title')" image="vartai-tvoros-kelio-uztvarai-1" priority>
      <BaseButton to="/kontaktai" variant="primary" size="lg">{{ t('home.hero.button') }}</BaseButton>
    </PageHero>

    <section class="py-20">
      <div class="container-page">
        <SectionHeading :eyebrow="t('home.about.eyebrow')" :title="t('home.about.title')" class="mb-0!">
          <div class="space-y-4">
            <p v-for="(p, i) in list('home.about.paragraphs')" :key="i">{{ p }}</p>
          </div>
          <BaseButton to="/paslaugos" class="mt-8 min-w-44">{{ t('home.about.button') }}</BaseButton>
        </SectionHeading>
      </div>
    </section>

    <section class="pb-20">
      <div class="container-page">
        <SectionHeading :eyebrow="t('home.gates.eyebrow')" :title="t('home.gates.title')">
          <p class="mx-auto max-w-xl">{{ t('home.gates.text') }}</p>
          <ContactLine class="mx-auto mt-2 max-w-xl" />
        </SectionHeading>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            v-for="card in gateCards"
            :key="card.id"
            :icon="card.icon"
            :to="card.to"
            :title="t(`home.gateCards.${card.id}`)"
            cta="Plačiau"
          />
        </div>
      </div>
    </section>

    <section class="bg-mist py-20">
      <div class="container-page">
        <SectionHeading :eyebrow="t('home.services.eyebrow')" :title="t('home.services.title')" />
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ServiceCard
            v-for="card in serviceCards"
            :key="card.id"
            :icon="card.icon"
            :to="card.to"
            :title="t(`home.serviceCards.${card.id}.title`)"
            :text="t(`home.serviceCards.${card.id}.text`)"
            cta="Plačiau"
          />
        </div>
      </div>
    </section>

    <PageHero :title="t('home.fences.title')" image="vartai-tvoros-kelio-uztvarai-7" as="h2">
      <BaseButton to="/tvoros" variant="primary" size="lg">{{ t('home.fences.button') }}</BaseButton>
    </PageHero>
  </div>
</template>
