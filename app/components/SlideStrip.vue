<script setup lang="ts">
// Slenkama juosta: pirštu arba rodyklėmis, po vieną elementą
defineProps<{ count: number; itemClass: string }>()
const track = useTemplateRef<HTMLElement>('track')
const scroll = (direction: 1 | -1) => {
  const item = track.value?.firstElementChild as HTMLElement | null
  if (item) track.value!.scrollBy({ left: direction * (item.offsetWidth + 24), behavior: 'smooth' })
}
</script>

<template>
  <div>
    <ul ref="track" class="flex snap-x snap-mandatory gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <li v-for="(_, index) in count" :key="index" :class="['shrink-0 snap-start', itemClass]"><slot :index="index" /></li>
    </ul>
    <div v-if="count > 1" class="mt-7 flex justify-center gap-3">
      <button
        v-for="direction in [-1, 1] as const"
        :key="direction"
        type="button"
        :aria-label="direction < 0 ? 'Ankstesnis' : 'Kitas'"
        class="grid size-12 place-items-center border border-dark text-dark transition-colors hover:border-brand-bright hover:bg-brand-bright hover:text-(--on-brand,#fff)"
        @click="scroll(direction)"
      >
        <BaseIcon :name="direction < 0 ? 'arrow-left' : 'arrow-right'" class="size-6" />
      </button>
    </div>
  </div>
</template>
