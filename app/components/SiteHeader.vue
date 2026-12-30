<script setup lang="ts">
// Puslapiai po „Paslaugos“; pavadinimai – bendras laukas service.<adresas>.navTitle
const services = ['vartai', 'tvoros', 'krovimo-sistemos', 'kelio-uztvarai', 'domofonai-ir-elektronines-spynos', 'iejimo-varteliai']

const site = useSite()
const route = useRoute()
const menuOpen = ref(false)

// Uždarom mobilų meniu perėjus į kitą puslapį
watch(() => route.fullPath, () => (menuOpen.value = false))

const isServicePath = computed(() => route.path === '/paslaugos' || services.some((slug) => route.path === `/${slug}`))

const { t } = useContent()
const links = computed(() => [
  { to: '/', label: t('menu.home') },
  { to: '/paslaugos', label: t('menu.services'), children: services.map((slug) => ({ to: `/${slug}`, label: t(`service.${slug}.navTitle`) })) },
  { to: '/galerija', label: t('menu.gallery') },
  { to: '/kontaktai', label: t('menu.contacts') },
])
const linkClass = 'text-[15px] font-bold tracking-[0.03em] text-dark uppercase transition-colors duration-200 hover:text-brand-bright'
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-black/5 bg-white">
    <div class="container-page flex h-18 items-center justify-between gap-6 md:h-21">
      <NuxtLink to="/" class="shrink-0" aria-label="Vartumita – pradinis">
        <AppImage src="/img/logotipas-240.webp" alt="Vartumita" sizes="212px" priority class="h-auto w-44 md:w-53" />
      </NuxtLink>

      <!-- Kompiuteris -->
      <nav class="hidden md:block" aria-label="Pagrindinis meniu">
        <ul class="flex items-center gap-6 lg:gap-8">
          <li v-for="link in links" :key="link.to" class="group relative">
            <NuxtLink
              :to="link.to"
              :class="[linkClass, 'flex items-center gap-1 py-7', link.children && isServicePath ? 'text-brand-bright!' : '']"
              exact-active-class="text-brand-bright!"
            >
              {{ link.label }}
              <BaseIcon v-if="link.children" name="chevron-down" class="size-4" />
            </NuxtLink>
            <ul
              v-if="link.children"
              class="invisible absolute top-full left-1/2 w-75 -translate-x-1/2 bg-white opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
            >
              <li v-for="child in link.children" :key="child.to">
                <NuxtLink :to="child.to" class="block px-6 py-4 text-[17px] leading-7 font-bold text-dark transition-colors hover:bg-dark hover:text-white" exact-active-class="bg-dark text-white!">
                  {{ child.label }}
                </NuxtLink>
              </li>
            </ul>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <a
          v-if="site.facebook"
          :href="site.facebook"
          target="_blank"
          rel="noopener"
          class="grid size-10 place-items-center rounded-full bg-mist text-dark transition-colors hover:bg-brand-bright hover:text-white"
          aria-label="Vartumita Facebook puslapis"
        >
          <BaseIcon name="facebook" class="size-5" />
        </a>
        <button
          type="button"
          class="grid size-11 place-items-center md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'"
          @click="menuOpen = !menuOpen"
        >
          <BaseIcon :name="menuOpen ? 'close' : 'menu'" class="size-6" />
        </button>
      </div>
    </div>

    <!-- Telefonas -->
    <nav v-show="menuOpen" id="mobile-menu" class="border-t border-black/5 bg-white md:hidden" aria-label="Meniu">
      <ul class="container-page py-3">
        <li v-for="link in links" :key="link.to">
          <NuxtLink :to="link.to" :class="[linkClass, 'block py-3']" exact-active-class="text-brand-bright!">{{ link.label }}</NuxtLink>
          <ul v-if="link.children" class="mb-2 border-l-2 border-mist pl-4">
            <li v-for="child in link.children" :key="child.to">
              <NuxtLink :to="child.to" class="block py-2.5 text-[17px] font-bold text-dark" exact-active-class="text-brand-bright!">{{ child.label }}</NuxtLink>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  </header>
</template>
