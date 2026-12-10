import { MongoClient } from 'mongodb'

// Svetainės tekstai – tiesiai iš Vartumitos DB (kolekcija websiteContent, viena eilutė).
// Juos redaguoja Vartumitos sistema (Nustatymai → Svetainės tekstai); laukų sąrašas ir numatytieji –
// vartumitaServer/data/websiteFields.ts, serveris paleidžiamas įrašo trūkstamus. Čia – tik skaitymas.

export type ContentTree = Record<string, unknown>

let client: MongoClient | null = null
let connecting: Promise<MongoClient> | null = null
// Paskutiniai sėkmingai nuskaityti tekstai: jei DB trumpam nepasiekiama, rodomi jie, o ne klaida
let lastGood: ContentTree | null = null

const getClient = (uri: string) => {
  if (client) return Promise.resolve(client)
  connecting ??= MongoClient.connect(uri, { serverSelectionTimeoutMS: 3000, maxPoolSize: 5 })
    .then((c) => (client = c))
    .finally(() => (connecting = null))
  return connecting
}

/** Visi tekstai (values objektas). Kiekvienam puslapiui – šviežias skaitymas, kad pakeitimai matytųsi iš karto. */
export async function readContent(): Promise<ContentTree> {
  const { mongodbUri } = useRuntimeConfig()
  if (!mongodbUri) throw createError({ statusCode: 500, statusMessage: 'Nenurodytas NUXT_MONGODB_URI' })

  try {
    const db = (await getClient(mongodbUri)).db()
    const doc = await db.collection('websiteContent').findOne({}, { projection: { values: 1 } })
    if (!doc?.values) throw new Error('websiteContent tuščias – paleiskite vartumitaServer (jis įrašo numatytuosius tekstus)')
    lastGood = doc.values as ContentTree
    return lastGood
  } catch (error) {
    console.error('[content] nepavyko nuskaityti tekstų:', error instanceof Error ? error.message : error)
    if (lastGood) return lastGood
    throw createError({ statusCode: 503, statusMessage: 'Svetainė laikinai nepasiekiama' })
  }
}
