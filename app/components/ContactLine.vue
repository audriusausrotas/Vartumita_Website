<script setup lang="ts">
// „Dėl paslaugų užsakymo ir kainų skambinkite … arba rašykite …“ – kartojasi daugelyje puslapių
const site = useSite()
const { t } = useContent()
</script>

<template>
  <p class="leading-relaxed">
    {{ t('contactLine.call') }}
    <a :href="site.telHref" class="font-semibold whitespace-nowrap text-brand hover:underline">{{ site.phone }}</a>
    {{ t('contactLine.write') }}
    <a :href="site.mailHref" class="font-semibold text-brand hover:underline">{{ site.email }}</a>
  </p>
</template>
