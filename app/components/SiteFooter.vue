<script setup lang="ts">
const site = useSite()
const { t } = useContent()
const { enabled, reset } = useCookieConsent()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-dark text-[17px] text-white">
    <div class="container-page py-14 text-center leading-7">
      <p class="mb-2 text-lg font-bold">{{ site.name }}</p>
      <p>Įmonės kodas: {{ site.companyCode }}</p>
      <p>PVM mokėtojo kodas: {{ site.vatCode }}</p>
      <p>Vadovas: {{ site.director }}</p>
      <p>{{ site.fullAddress }}</p>
      <p class="mt-2">
        <a :href="site.mailHref" class="transition-colors hover:text-brand-bright">{{ site.email }}</a>
        <span class="mx-2 text-white/40">|</span>
        <a :href="site.telHref" class="whitespace-nowrap transition-colors hover:text-brand-bright">{{ site.phone }}</a>
      </p>
      <a
        v-if="site.facebook"
        :href="site.facebook"
        target="_blank"
        rel="noopener"
        class="mx-auto mt-7 grid size-10 place-items-center rounded-full bg-mist text-dark transition-colors hover:bg-brand-bright hover:text-white"
        aria-label="Vartumita Facebook puslapis"
      >
        <BaseIcon name="facebook" class="size-5" />
      </a>
    </div>
    <div class="border-t border-white/10 py-4 text-center text-sm text-white/80">
      <p>© {{ year }} {{ site.name }}. Visos teisės saugomos.</p>
      <p v-if="t('privacy') || enabled" class="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-1">
        <NuxtLink v-if="t('privacy')" :to="t('privacy')" class="underline underline-offset-4 transition-colors hover:text-brand-bright">Privatumo politika</NuxtLink>
        <button v-if="enabled" type="button" class="cursor-pointer underline underline-offset-4 transition-colors hover:text-brand-bright" @click="reset">Slapukų pasirinkimas</button>
      </p>
    </div>
  </footer>
</template>
