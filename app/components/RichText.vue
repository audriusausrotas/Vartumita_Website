<script setup lang="ts">
// Formatuotas tekstas iš Platformos – savo stiliais ir be svetimo HTML
import type { RichNode } from '../svetaine/tipai'

defineProps<{ nodes: RichNode[] }>()
const tags = { p: 'p', h: 'h3', h3: 'h4', ul: 'ul', ol: 'ol' } as const
const styles = {
  p: 'whitespace-pre-line',
  h: 'text-xl leading-snug font-bold text-dark',
  h3: 'font-bold text-dark',
  ul: 'list-inside list-disc',
  ol: 'list-inside list-decimal',
}
</script>

<template>
  <div class="space-y-4">
    <template v-for="(node, i) in nodes" :key="i">
      <hr v-if="node.kind === 'hr'" class="border-black/15" />
      <component :is="tags[node.kind]" v-else :class="styles[node.kind]">
        <template v-if="node.kind === 'ul' || node.kind === 'ol'"><li v-for="(line, j) in node.lines" :key="j"><RichRuns :runs="line" /></li></template>
        <RichRuns v-else :runs="node.lines[0] ?? []" />
      </component>
    </template>
  </div>
</template>
