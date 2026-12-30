<script setup lang="ts">
const { t } = useContent()
const { asking, restore, choose } = useCookieConsent()
onMounted(restore)

const button = 'min-h-11 flex-1 border-2 px-5 py-2 text-base leading-tight font-bold transition-colors sm:flex-none'
</script>

<template>
  <!-- sticky, ne fixed: puslapio gale juosta stovi po apačia, o ne ant jos -->
  <section
    v-if="asking"
    aria-label="Slapukai"
    class="sticky bottom-0 z-40 border-t border-black/10 bg-white text-ink shadow-[0_-6px_24px_rgb(0_0_0/0.12)] print:hidden"
  >
    <div class="container-page flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
      <p class="text-base leading-6">
        <span class="whitespace-pre-line">{{ t('cookies.text') }}</span>
        <template v-if="t('privacy')">
          {{ ' ' }}<NuxtLink :to="t('privacy')" class="font-bold underline underline-offset-4 hover:text-brand">Privatumo politika</NuxtLink>
        </template>
      </p>
      <div class="flex shrink-0 gap-3">
        <button type="button" :class="[button, 'border-dark text-dark hover:bg-mist']" @click="choose('ne')">Nesutinku</button>
        <button type="button" :class="[button, 'border-dark bg-dark text-white hover:bg-black']" @click="choose('taip')">Sutinku</button>
      </div>
    </div>
  </section>
</template>
