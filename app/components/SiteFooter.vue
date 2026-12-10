<script setup lang="ts">
const site = useSite()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-dark text-sm text-white/90">
    <div class="container-page py-12 text-center leading-relaxed">
      <p class="mb-2 font-bold text-white">{{ site.name }}</p>
      <p>Įmonės kodas: {{ site.companyCode }}</p>
      <p>PVM mokėtojo kodas: {{ site.vatCode }}</p>
      <p>Vadovas: {{ site.director }}</p>
      <p>{{ site.fullAddress }}</p>
      <p class="mt-2">
        <a :href="site.mailHref" class="hover:text-brand">{{ site.email }}</a>
        <span class="mx-2 text-white/40">|</span>
        <a :href="site.telHref" class="whitespace-nowrap hover:text-brand">{{ site.phone }}</a>
      </p>
      <a
        :href="site.facebook"
        target="_blank"
        rel="noopener"
        class="mx-auto mt-6 grid size-9 place-items-center rounded-full bg-white text-dark transition-colors hover:bg-brand hover:text-white"
        aria-label="Vartumita Facebook puslapis"
      >
        <BaseIcon name="facebook" class="size-5" />
      </a>
    </div>
    <div class="border-t border-white/10 py-4 text-center text-xs text-white/70">
      © {{ year }} {{ site.name }}. Visos teisės saugomos.
    </div>
  </footer>
</template>
