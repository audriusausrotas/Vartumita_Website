// Svetainės tekstai iš DB (server/api/content). Kraunami vieną kartą app.vue (useSiteContentLoad), o puslapiai ir
// komponentai juos skaito per useContent() pagal raktą – tie patys raktai kaip Platformos clients/vartumita/website.json.

export type ContentTree = Record<string, unknown>

/** Nuotrauka: svetainės (/img/<vardas>-<plotis>.webp) arba įkelta Platformoje (/media/…) */
export interface SiteImage {
  src: string
  alt?: string
  category?: string
}

/** Svetainės nuotraukos (images.generated.json) adresas */
export const ownImage = (name: string): SiteImage => ({ src: ownImageSrc(name) })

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

  /** Vienos eilutės / ilgesnis tekstas; own – rodomas, kol Platformoje tokio lauko dar nėra */
  const t = (key: string, own?: string): string => {
    const value = valueAt(data.value, key)
    if (typeof value === 'string') return value
    if (own !== undefined) return own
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

  /** Nuotraukos (laukai images.*); own – svetainės nuotraukos, rodomos, kol Platformoje tokio lauko dar nėra */
  const images = (key: string, own: SiteImage[]): SiteImage[] => {
    const value = valueAt(data.value, `images.${key}`)
    if (!Array.isArray(value)) return own
    return value.filter((v): v is SiteImage => !!v && typeof v === 'object' && typeof (v as SiteImage).src === 'string')
  }

  return { t, list, images }
}
