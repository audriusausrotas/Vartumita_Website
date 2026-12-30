<script setup lang="ts">
import type { RichNode } from '../svetaine/tipai'

defineProps<{ eyebrow: string; title: string; text: RichNode[]; contactLine: boolean; button: string; link: string; background: string; tight?: boolean }>()
</script>

<template>
  <section :class="['py-20', tight ? 'pt-0' : '', background === 'mist' ? 'bg-mist' : '']">
    <div class="container-page">
      <SectionHeading :eyebrow="eyebrow" :title="title" class="mb-0!">
        <template v-if="text.length || contactLine || (button && link)" #default>
          <RichText v-if="text.length" :nodes="text" />
          <ContactLine v-if="contactLine" class="mt-4" />
          <BaseButton v-if="button && link" :link="link" class="mt-10 min-w-65">{{ button }}</BaseButton>
        </template>
      </SectionHeading>
    </div>
  </section>
</template>
