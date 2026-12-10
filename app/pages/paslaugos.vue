<script setup lang="ts">
import type { IconName } from '~/data/icons'

usePageSeo({
  title: 'Tvorų, vartų ir jų priedų montavimo, remonto paslaugos Kaune | Vartumita, UAB',
  description:
    'Vartų, tvorų gamyba ir montavimas | Vartų automatikų montavimas | Vartų automatikų remontas | Įėjimo vartelių montavimas | Kelio užtvarų montavimas',
})

const cards: { icon: IconName; title: string; to: string }[] = [
  { icon: 'kiemo-vartai', title: 'Vartų gamyba ir montavimas', to: '/vartai' },
  { icon: 'automatika', title: 'Vartų automatikų montavimas', to: '/vartai' },
  { icon: 'remontas', title: 'Vartų, automatikų remontas', to: '/vartai' },
  { icon: 'iejimo-varteliai', title: 'Įėjimo vartelių montavimas', to: '/iejimo-varteliai' },
  { icon: 'tvoros', title: 'Tvorų montavimas', to: '/tvoros' },
  { icon: 'krovimo-sistemos', title: 'Krovimo sistemų montavimas', to: '/krovimo-sistemos' },
  { icon: 'kelio-uztvarai', title: 'Kelio užtvarų montavimas', to: '/kelio-uztvarai' },
  { icon: 'domofonai', title: 'Domofonai ir elektroninės spynos', to: '/domofonai-ir-elektronines-spynos' },
]
</script>

<template>
  <div>
    <PageHero title="Tvorų, vartų ir jų priedų montavimo, remonto paslaugos" />
    <section class="bg-mist py-16">
      <div class="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <ServiceCard v-for="card in cards" :key="card.title" v-bind="card" cta="Daugiau" heading-level="h2" />
      </div>
    </section>
  </div>
</template>
