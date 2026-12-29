// Svetainės tekstai iš DB (server/api/content). Kraunami vieną kartą app.vue (useSiteContentLoad), o puslapiai ir
// komponentai juos skaito per useContent() pagal raktą – tie patys raktai kaip Platformos clients/vartumita/website.json.

type ContentTree = Record<string, unknown>
const KEY = 'site-content'

/** app.vue: užkrauna tekstus prieš piešiant puslapį (SSR – kiekvienam užklausimui šviežiai) */
export const useSiteContentLoad = () => useFetch<ContentTree>('/api/content', { key: KEY, dedupe: 'defer' })

const valueAt = (tree: unknown, key: string): unknown =>
  key.split('.').reduce<unknown>((node, part) => (node && typeof node === 'object' ? (node as ContentTree)[part] : undefined), tree)

export const useContent = () => {
  const { data } = useNuxtData<ContentTree>(KEY)

  const warn = (key: string) => {
    if (import.meta.dev) console.warn(`[content] nėra teksto „${key}“ – ar jis yra Platformos clients/vartumita/website.json?`)
  }

  /** Vienos eilutės / ilgesnis tekstas */
  const t = (key: string): string => {
    const value = valueAt(data.value, key)
    if (typeof value === 'string') return value
    warn(key)
    return ''
  }

  /** Pastraipų sąrašas */
  const list = (key: string): string[] => {
    const value = valueAt(data.value, key)
    if (Array.isArray(value)) return value.filter((v): v is string => typeof v === 'string')
    warn(key)
    return []
  }

  return { t, list }
}
