import { blocks } from '../blokai'
import { fields, groups } from './laukai'
import { pages } from './puslapiai'
import type { Block, Data, Field, SitePage } from './tipai'

export { blocks, fields, groups, pages }

export const ARTICLES = '/straipsniai'

/** Visas aprašas – jį skaito Platforma (server/routes/platforma.json.get.ts) */
export const schema = {
  // adreso pradžia ir kuo prasideda naujas straipsnis
  articles: { path: ARTICLES, blocks: [{ id: 'tekstas', type: 'ilgas-tekstas', data: {} }] },
  groups,
  fields,
  blocks,
  pages,
  // adresai, kurių naujas puslapis užimti negali
  reserved: ['/api', '/media', '/img', '/sitemap', '/robots'],
}

const empty = (field: Field): unknown => {
  if (field.default !== undefined) return field.default
  if (field.type === 'bool') return false
  if (field.type === 'select') return field.options?.[0]?.id ?? ''
  return ['rich', 'images', 'group'].includes(field.type) ? [] : ''
}

/** Visi laukai su reikšmėmis: ko nėra – numatytoji (pvz. bloke, papildytame nauju lauku) */
const fill = (defs: Field[], data: Data): Data =>
  Object.fromEntries(
    defs.map((field) => {
      const value = data[field.key] ?? empty(field)
      // puslapiui – pats pasirinktos ikonos piešinys; nežinoma – tuščia, nes piešinys rodomas kaip HTML (BlockIcon.vue)
      if (field.options?.some((option) => option.icon)) return [field.key, field.options.find((option) => option.id === value)?.icon ?? '']
      return [field.key, field.fields && Array.isArray(value) ? value.map((item) => fill(field.fields!, item as Data)) : value]
    }),
  )

/** Puslapis rodymui: tik svetainės mokami blokai, visi jų laukai užpildyti */
export const ready = (page: SitePage): SitePage => ({
  id: page.id,
  path: page.path,
  title: page.title,
  seo: page.seo,
  ...(page.off && { off: true }),
  ...(page.article && { article: true, date: page.date, cover: page.cover }),
  blocks: page.blocks.flatMap((block): Block[] => {
    const def = blocks.find((b) => b.type === block.type)
    return def ? [{ id: block.id, type: block.type, data: fill(def.fields, block.data) }] : []
  }),
})

export const defaults: Data = fill(fields, {})
