<script setup lang="ts">
// „Dėl paslaugų užsakymo ir kainų skambinkite … arba rašykite …“ – kartojasi daugelyje puslapių
const site = useSite()
const { t } = useContent()
</script>

<template>
  <p>
    {{ t('contactLine.call') }}
    <a :href="site.telHref" class="font-bold whitespace-nowrap text-dark transition-colors hover:text-brand-bright">{{ site.phone }}</a>
    {{ t('contactLine.write') }}
    <a :href="site.mailHref" class="font-bold text-dark transition-colors hover:text-brand-bright">{{ site.email }}</a>
  </p>
</template>
