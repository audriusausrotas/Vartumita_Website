// Svetainės tekstai – iš Vartumitos sistemos (Platforma, modulis „website“): Nustatymai → Svetainė. Laukų sąrašas ir numatytieji –
// Platformos clients/vartumita/website.json. Čia – tik skaitymas.

export type ContentTree = Record<string, unknown>

// Paskutiniai sėkmingai nuskaityti tekstai: jei sistema trumpam nepasiekiama, rodomi jie, o ne klaida
let lastGood: ContentTree | null = null

/** Visi tekstai (medis pagal raktą). Kiekvienam puslapiui – šviežias skaitymas, kad pakeitimai matytųsi iš karto. */
export async function readContent(): Promise<ContentTree> {
  const { contentUrl } = useRuntimeConfig()
  try {
    const body = await $fetch<{ success?: boolean; data?: ContentTree; message?: string }>(contentUrl, { timeout: 3000, retry: 1 })
    if (!body?.success || !body.data) throw new Error(body?.message || 'netikėtas atsakymas')
    lastGood = body.data
    return lastGood
  } catch (error) {
    console.error('[content] nepavyko nuskaityti tekstų:', error instanceof Error ? error.message : error)
    if (lastGood) return lastGood
    throw createError({ statusCode: 503, statusMessage: 'Svetainė laikinai nepasiekiama' })
  }
}
