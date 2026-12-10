<script setup lang="ts">
// Nuotraukos peržiūra per visą ekraną. Natūralus <dialog>: Esc uždaro, fokusas lieka viduje.
import type { GalleryItem } from '~/data/gallery'

const props = defineProps<{ items: GalleryItem[] }>()
const index = defineModel<number | null>({ required: true })

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const current = computed(() => (index.value === null ? null : props.items[index.value]))

watch(index, (i) => {
  if (!dialog.value) return
  if (i !== null && !dialog.value.open) dialog.value.showModal()
  if (i === null && dialog.value.open) dialog.value.close()
})

const step = (dir: 1 | -1) => {
  if (index.value === null) return
  index.value = (index.value + dir + props.items.length) % props.items.length
}

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}

// Braukimas telefone
let touchX = 0
const onTouchStart = (e: TouchEvent) => (touchX = e.changedTouches[0]?.clientX ?? 0)
const onTouchEnd = (e: TouchEvent) => {
  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
}
</script>

<template>
  <dialog
    ref="dialog"
    class="m-0 size-full max-h-none max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
    aria-label="Nuotraukos peržiūra"
    @close="index = null"
    @keydown="onKey"
    @click.self="index = null"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <template v-if="current">
      <div class="flex size-full items-center justify-center p-4 sm:p-14" @click.self="index = null">
        <AppImage
          :key="current.name"
          :name="current.name"
          :alt="current.alt"
          sizes="100vw"
          priority
          class="max-h-full w-auto max-w-full object-contain"
        />
      </div>

      <p class="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80">
        {{ current.alt }} · {{ (index ?? 0) + 1 }} / {{ items.length }}
      </p>

      <button type="button" class="absolute top-3 right-3 grid size-11 place-items-center hover:text-brand-bright" aria-label="Uždaryti" @click="index = null">
        <BaseIcon name="close" class="size-7" />
      </button>
      <button type="button" class="absolute top-1/2 left-2 grid size-12 -translate-y-1/2 place-items-center hover:text-brand-bright" aria-label="Ankstesnė" @click="step(-1)">
        <BaseIcon name="arrow-left" class="size-8" />
      </button>
      <button type="button" class="absolute top-1/2 right-2 grid size-12 -translate-y-1/2 place-items-center hover:text-brand-bright" aria-label="Kita" @click="step(1)">
        <BaseIcon name="arrow-right" class="size-8" />
      </button>
    </template>
  </dialog>
</template>
