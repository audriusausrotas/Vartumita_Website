<script setup lang="ts">
import type { IconName } from '~/data/icons'

usePageSeo({
  title: 'Tvoros, vartai ir jų automatikos montavimas | Vartumita, UAB',
  description:
    'Vartų ir jų automatikos gamybos ir montavimo paslaugos | Garažo vartai | Kiemo vartai | Pramoniniai vartai | Greitaeigiai vartai | Įėjimo varteliai',
})

const gateCards: { icon: IconName; title: string; to: string }[] = [
  { icon: 'garazo-vartai', title: 'Garažo vartai', to: '/vartai#garazo-vartai' },
  { icon: 'kiemo-vartai', title: 'Kiemo vartai', to: '/vartai#kiemo-vartai' },
  { icon: 'pramoniniai-vartai', title: 'Pramoniniai vartai', to: '/vartai' },
  { icon: 'greitaeigiai-vartai', title: 'Greitaeigiai vartai', to: '/vartai' },
  { icon: 'krovimo-sistemos', title: 'Krovimo sistemos', to: '/krovimo-sistemos' },
  { icon: 'iejimo-varteliai', title: 'Įėjimo varteliai', to: '/iejimo-varteliai' },
]

const serviceCards: { icon: IconName; title: string; text: string; to: string }[] = [
  { icon: 'automatika', title: 'Vartų automatikos įdiegimas', text: 'Kokybiškai ir greitai montuojame vartų automatiką.', to: '/vartai' },
  { icon: 'krovimo-sistemos', title: 'Krovimo sistemų montavimas', text: 'Teikiame pramoninių krovimo sistemų montavimo paslaugas.', to: '/krovimo-sistemos' },
  { icon: 'kelio-uztvarai', title: 'Kelio užtvarų montavimas', text: 'Greitai ir nebrangiai montuojame kelio užtvarus ir šlagbaumus.', to: '/kelio-uztvarai' },
  { icon: 'domofonai', title: 'Domofonai ir elektroninės spynos', text: 'Telefonspynių bei elektronspynių montavimas ir priežiūra.', to: '/domofonai-ir-elektronines-spynos' },
]
</script>

<template>
  <div>
    <PageHero title="Vartų ir jų automatikos gamybos ir montavimo paslaugos" image="vartai-tvoros-kelio-uztvarai-1" priority>
      <BaseButton to="/kontaktai" variant="primary" size="lg">Susisiekite</BaseButton>
    </PageHero>

    <section class="py-20">
      <div class="container-page">
        <SectionHeading eyebrow="Apie mus" title="Vartų, tvorų gamyba ir priežiūra" class="mb-0!">
          <div class="space-y-4">
            <p>
              UAB „Vartumita“ specializuojasi kiemo ir garažo vartų, tvorų, kelio užtvarų srityje. Projektuojame, įrengiame ir
              teikiame visapusę priežiūrą bei remonto paslaugas. Taip pat įrengiame krovimo sistemas, domofonus bei el. spynas.
              Mūsų paslaugos skirtos individualiems klientams ir įmonėms. Projektuojame kiemo vartus bei tvoras privatiems ir
              komerciniams objektams. Mūsų produktai ir darbų sauga atitinka visus Europos Sąjungos keliamus reikalavimus.
              Siūlome patikimus ir ilgaamžius sprendimus, kuriais galima pasitikėti. Paslaugas teikiame visoje Lietuvoje,
              tapsime patikimu partneriu įgyvendinant tiek mažus, tiek ir didelius projektus.
            </p>
            <p>Dirbame su visų gamintojų produkcija, todėl mūsų klientai turi laisvę rinktis norimus produktus.</p>
            <p>
              Siūlome lanksčius ir nestandartinius sprendimus tiek verslo, tiek individualiems klientams. Mūsų specialistai
              visada patars ir suteiks išsamią konsultaciją, todėl pasirinksite tinkamiausią sprendimą. Susikurkite savo vartų
              ar tvoros viziją, o mes pasirūpinsime jos įgyvendinimu nuo projektavimo ir įrengimo iki garantinės priežiūros.
            </p>
          </div>
          <BaseButton to="/paslaugos" class="mt-8 min-w-44">Paslaugos</BaseButton>
        </SectionHeading>
      </div>
    </section>

    <section class="pb-20">
      <div class="container-page">
        <SectionHeading eyebrow="Vartai" title="Vartų gamybos ir montavimo paslaugos">
          <p class="mx-auto max-w-xl">
            Teikiame kokybiškas vartų gamybos ir montavimo paslaugas. Dirbame su visais Lietuvoje veikiančiais vartų gamintojais.
          </p>
          <ContactLine class="mx-auto mt-2 max-w-xl" />
        </SectionHeading>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard v-for="card in gateCards" :key="card.title" v-bind="card" cta="Plačiau" />
        </div>
      </div>
    </section>

    <section class="bg-mist py-20">
      <div class="container-page">
        <SectionHeading eyebrow="Paslaugos" title="Vartų ir automatikų įdiegimo ir priežiūros paslaugos" />
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ServiceCard v-for="card in serviceCards" :key="card.title" v-bind="card" cta="Plačiau" />
        </div>
      </div>
    </section>

    <PageHero title="Tvorų gamyba ir montavimas" image="vartai-tvoros-kelio-uztvarai-7" as="h2">
      <BaseButton to="/tvoros" variant="primary" size="lg">Plačiau</BaseButton>
    </PageHero>
  </div>
</template>
