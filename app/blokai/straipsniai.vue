<script setup lang="ts">
import type { ArticleCard } from '../svetaine/tipai'

const props = defineProps<{ title: string; show: string; background: string; articles: ArticleCard[] }>()
const shown = computed(() => (props.show === '3' ? props.articles.slice(0, 3) : props.articles))
const colors = useBackground(() => props.background)
</script>

<template>
  <section v-if="shown.length" class="py-16" v-bind="colors">
    <div class="container-page">
      <SectionHeading v-if="title" :title="title" />
      <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="article in shown" :key="article.path">
          <NuxtLink :to="article.path" class="group paper flex h-full flex-col shadow-[0_2px_14px_rgb(0_0_0/0.08)]">
            <AppImage v-if="article.image" :src="article.image.src" :alt="article.image.alt ?? ''" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" class="aspect-3/2 w-full object-cover" />
            <div class="flex flex-1 flex-col px-6 py-7">
              <time v-if="article.date" :datetime="article.date" class="text-[15px] text-ink-muted">{{ longDate(article.date) }}</time>
              <component :is="title ? 'h3' : 'h2'" class="mt-1 text-xl leading-snug font-bold text-dark transition-colors group-hover:text-brand">{{ article.title }}</component>
              <p v-if="article.text" class="mt-3 line-clamp-4 leading-7">{{ article.text }}</p>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
