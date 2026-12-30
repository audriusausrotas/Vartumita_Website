// Visam tinklapiui bendri laukai (svetaine/laukai.ts): numatytosios reikšmės ir Platformoje pakeistos. Užkraunami vieną kartą app.vue.
import type { MenuLink, SiteImage } from '../svetaine/tipai'

const KEY = 'site'

/** Redaktoriaus peržiūros žetonas (?perziura=…): su juo rodomi juodraščiai */
export const usePreviewToken = () => {
  const { perziura } = useRoute().query
  return typeof perziura === 'string' && perziura ? perziura : undefined
}

export const useSiteLoad = () => useFetch('/api/site', { key: KEY, query: { perziura: usePreviewToken() } })

export const useContent = () => {
  const { data } = useNuxtData<Record<string, unknown>>(KEY)

  const t = (key: string): string => {
    const value = data.value?.[key]
    if (typeof value === 'string') return value
    if (import.meta.dev) console.warn(`[content] nėra lauko „${key}“ (svetaine/laukai.ts)`)
    return ''
  }

  const images = (key: string): SiteImage[] => (data.value?.[key] as SiteImage[] | undefined) ?? []

  const menu = computed(() => (data.value?.menu as MenuLink[] | undefined) ?? [])

  return { t, images, menu }
}
