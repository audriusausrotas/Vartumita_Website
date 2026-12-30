<template>
  <div class="flex min-h-dvh flex-col">
    <a href="#turinys" class="sr-only z-50 bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
      Pereiti prie turinio
    </a>
    <SiteNotice />
    <SiteHeader />
    <main id="turinys" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
    <CookieBar />
  </div>
</template>
