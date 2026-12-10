<script setup lang="ts">
// „Dėl paslaugų užsakymo ir kainų skambinkite … arba rašykite …“ – kartojasi daugelyje puslapių
const site = useSite()
</script>

<template>
  <p class="leading-relaxed">
    Dėl paslaugų užsakymo ir kainų skambinkite
    <a :href="site.telHref" class="font-semibold whitespace-nowrap text-brand hover:underline">{{ site.phone }}</a>
    arba rašykite į
    <a :href="site.mailHref" class="font-semibold text-brand hover:underline">{{ site.email }}</a>
  </p>
</template>
