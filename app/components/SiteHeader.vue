<script setup lang="ts">
import { services } from '~/data/services'

const site = useSite()
const route = useRoute()
const menuOpen = ref(false)

// Uždarom mobilų meniu perėjus į kitą puslapį
watch(() => route.fullPath, () => (menuOpen.value = false))

const isServicePath = computed(() => route.path === '/paslaugos' || services.some((s) => route.path === `/${s.slug}`))

// Paslaugų pavadinimai meniu – DB (service.<slug>.navTitle)
const { t } = useContent()
const links = computed(() => [
  { to: '/', label: 'Pradinis' },
  { to: '/paslaugos', label: 'Paslaugos', children: services.map((s) => ({ to: `/${s.slug}`, label: t(`service.${s.slug}.navTitle`) })) },
  { to: '/galerija', label: 'Galerija' },
  { to: '/kontaktai', label: 'Kontaktai' },
])
const linkClass = 'text-xs font-bold tracking-wider uppercase transition-colors hover:text-brand'
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-black/5 bg-white">
    <div class="container-page flex h-16 items-center justify-between gap-6">
      <NuxtLink to="/" class="shrink-0" aria-label="Vartumita – pradinis">
        <AppImage name="logotipas" alt="Vartumita" sizes="160px" priority class="h-auto w-40" />
      </NuxtLink>

      <!-- Kompiuteris -->
      <nav class="hidden md:block" aria-label="Pagrindinis meniu">
        <ul class="flex items-center gap-8">
          <li v-for="link in links" :key="link.to" class="group relative">
            <NuxtLink
              :to="link.to"
              :class="[linkClass, 'flex items-center gap-1 py-5', link.children && isServicePath ? 'text-brand' : '']"
              active-class="text-brand"
            >
              {{ link.label }}
              <BaseIcon v-if="link.children" name="chevron-down" class="size-3.5" />
            </NuxtLink>
            <ul
              v-if="link.children"
              class="invisible absolute top-full left-1/2 w-72 -translate-x-1/2 border-t-2 border-brand-bright bg-white py-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
            >
              <li v-for="child in link.children" :key="child.to">
                <NuxtLink :to="child.to" class="block px-5 py-2.5 text-sm hover:bg-mist hover:text-brand" active-class="text-brand">
                  {{ child.label }}
                </NuxtLink>
              </li>
            </ul>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <a
          :href="site.facebook"
          target="_blank"
          rel="noopener"
          class="grid size-9 place-items-center rounded-full bg-mist text-dark transition-colors hover:bg-brand hover:text-white"
          aria-label="Vartumita Facebook puslapis"
        >
          <BaseIcon name="facebook" class="size-5" />
        </a>
        <button
          type="button"
          class="grid size-10 place-items-center md:hidden"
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
          <NuxtLink :to="link.to" :class="[linkClass, 'block py-3']" exact-active-class="text-brand">{{ link.label }}</NuxtLink>
          <ul v-if="link.children" class="mb-2 border-l-2 border-mist pl-4">
            <li v-for="child in link.children" :key="child.to">
              <NuxtLink :to="child.to" class="block py-2 text-sm" active-class="text-brand">{{ child.label }}</NuxtLink>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  </header>
</template>
