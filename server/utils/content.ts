// Turinys: svetainės numatytasis (app/svetaine) ir ant jo – Platformoje (modulis „website“) paskelbti pakeitimai. Platformai neatsakant
// rodomas paskutinis gautas, o jo dar nesant – numatytasis: svetainė veikia ir be Platformos.
import { createHash } from 'node:crypto'
import type { H3Event } from 'h3'
import { ARTICLES, defaults, pages, ready, schema } from '~~/app/svetaine'
import type { ArticleCard, Data, MenuLink, SitePage } from '~~/app/svetaine/tipai'

/** Aprašas Platformai ir jo maiša: pagal ją Platforma žino, kad svetainė pasikeitė, ir aprašą pasiima iš naujo */
export const schemaText = JSON.stringify(schema)
const schemaHash = createHash('sha256').update(schemaText).digest('hex')

interface Content {
  fields: Data
  pages: SitePage[]
}
/** Platformos atsakymas: tik kas pakeista; hidden – paslėpti pačios svetainės straipsniai */
interface Changes extends Content {
  hidden?: string[]
}

/** Meniu be punktų į puslapius, kurių nėra (nepaskelbtas, ištrintas, straipsniai – kol nė vieno nėra) */
const menu = (items: MenuLink[], pages: SitePage[]): MenuLink[] => {
  const exists = (link: string) => !link.startsWith('/') || pages.some((page) => page.path === link.replace(/[?#].*$/, ''))
  return items
    .map((item) => ({ ...item, children: item.children.filter((child) => exists(child.link)) }))
    .filter((item) => (item.link ? exists(item.link) : item.children.length))
}

/** preview – redaktorius mato ir dar tuščią straipsnių puslapį */
const merge = (changes: Changes, preview = false): Content => {
  const changed = new Map(changes.pages.map((page) => [page.id, page]))
  const ids = new Set(pages.map((page) => page.id))
  const all = [...pages.map((page) => changed.get(page.id) ?? page), ...changes.pages.filter((page) => !ids.has(page.id))]
    .filter((page) => !changes.hidden?.includes(page.id))
    .map(ready)
  // lankytojams rodomi puslapiai: ne paslėpti, o straipsnių – kai yra bent vienas; pagal juos ir meniu
  const listed = all.filter((page) => !page.off && (page.path !== ARTICLES || all.some((other) => other.article && !other.off)))
  const fields: Data = { ...defaults, ...changes.fields }
  return { fields: { ...fields, menu: menu(fields.menu as MenuLink[], listed) }, pages: preview ? all : listed }
}

/** Straipsnių sąrašas: naujausi – pradžioje */
export const articleCards = ({ pages }: Content): ArticleCard[] =>
  pages
    .filter((page) => page.article && !page.off)
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
    .map(({ path, title, date, seo, cover }) => ({ path, title, date, text: seo.description, image: cover?.[0] }))

async function load(token?: string): Promise<Content> {
  const { contentUrl } = useRuntimeConfig()
  const url = new URL('site', contentUrl) // …/api/website/content → …/api/website/site
  url.searchParams.set('v', schemaHash)
  if (token) url.searchParams.set('perziura', token)
  const body = await $fetch<{ success?: boolean; data?: Changes; message?: string }>(url.href, { timeout: 4000, retry: 0 })
  if (!body?.success || !Array.isArray(body.data?.pages)) throw new Error(body?.message || 'netikėtas atsakymas')
  return merge(body.data, !!token)
}

// Vienam puslapiui turinio prireikia kelis kartus (laukai, puslapis), todėl Platformos klausiama ne dažniau kaip kas FRESH_MS
const FRESH_MS = 3000
let last: Content = merge({ fields: {}, pages: [] })
let asked = 0
let current: Promise<Content> | null = null
let failed = false
/** Platformai stringant lankytojas ilgiau nelaukia: gauna paskutinį turimą turinį */
const WAIT_MS = 1000

export async function readContent(event: H3Event): Promise<Content> {
  setHeader(event, 'cache-control', 'no-store')
  const token = getQuery(event).perziura
  if (typeof token === 'string' && token) {
    try {
      return await load(token)
    } catch (error) {
      const status = (error as { statusCode?: number }).statusCode
      throw createError({ statusCode: status === 403 ? 403 : 503, statusMessage: status === 403 ? 'Preview expired' : 'Preview unavailable' })
    }
  }
  if (!current && Date.now() - asked < FRESH_MS) return last
  current ??= load()
    .then((content) => {
      failed = false
      return (last = content)
    })
    .catch((error) => {
      if (!failed) console.error('[content] nepavyko nuskaityti turinio:', error instanceof Error ? error.message : error)
      failed = true
      return last
    })
    .finally(() => {
      asked = Date.now()
      current = null
    })
  return Promise.race([current, new Promise<Content>((done) => setTimeout(() => done(last), WAIT_MS))])
}
