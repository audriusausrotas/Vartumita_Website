<script setup lang="ts">
// Formatuotas tekstas iš Platformos – savo stiliais ir be svetimo HTML
import type { RichNode } from '../svetaine/tipai'

defineProps<{ nodes: RichNode[] }>()
const tags = { p: 'p', h: 'h3', ul: 'ul', ol: 'ol' } as const
const styles = { p: 'whitespace-pre-line', h: 'text-xl leading-snug font-bold text-dark', ul: 'list-inside list-disc', ol: 'list-inside list-decimal' }
</script>

<template>
  <div class="space-y-4">
    <component :is="tags[node.kind]" v-for="(node, i) in nodes" :key="i" :class="styles[node.kind]">
      <template v-if="node.kind === 'p' || node.kind === 'h'"><RichRuns :runs="node.lines[0] ?? []" /></template>
      <template v-else><li v-for="(line, j) in node.lines" :key="j"><RichRuns :runs="line" /></li></template>
    </component>
  </div>
</template>
