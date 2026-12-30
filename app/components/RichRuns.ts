import type { FunctionalComponent } from 'vue'
import { NuxtLink } from '#components'
import type { RichRun } from '../svetaine/tipai'

/** Vienos eilutės dalys: tekstas, paryškinimas, pasvirimas, nuorodos */
const RichRuns: FunctionalComponent<{ runs: RichRun[] }> = ({ runs }) =>
  runs.map(({ text, bold, italic, href }) => {
    const styled = italic ? h('em', text) : text
    const node = bold ? h('strong', styled) : styled
    if (!href) return node
    const style = { class: 'font-bold text-dark underline decoration-brand-bright underline-offset-4 transition-colors hover:text-brand-bright' }
    if (href.startsWith('/')) return h(NuxtLink, { to: href, ...style }, () => node)
    return h('a', { href, ...style, ...(/^https?:/.test(href) && { target: '_blank', rel: 'noopener' }) }, node)
  })
RichRuns.props = ['runs']

export default RichRuns
