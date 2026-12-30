// Svetainės aprašas Platformai (/platforma.json): kokius blokus, puslapius ir bendrus laukus klientas gali redaguoti.
// Laukų rūšys ir taisyklės – Platformos README „Tinklapio redaktorius“.

/** Nuotrauka: svetainės (/img/<vardas>-<plotis>.webp) arba įkelta Platformoje (/media/…) */
export interface SiteImage {
  src: string
  alt?: string
  category?: string
}

export interface RichRun {
  text: string
  bold?: boolean
  italic?: boolean
  href?: string
}

/** Formatuotas tekstas: pastraipos (p), paantraštės (h) ir sąrašai (ul, ol – po eilutę punktui) */
export interface RichNode {
  kind: 'p' | 'h' | 'ul' | 'ol'
  lines: RichRun[][]
}

export type Data = { [key: string]: unknown }

export interface Field {
  key: string
  label: string
  type: 'text' | 'textarea' | 'rich' | 'images' | 'color' | 'link' | 'select' | 'bool' | 'group'
  group?: string
  default?: unknown
  required?: boolean
  seo?: boolean
  format?: 'email' | 'url'
  hint?: string
  max?: number
  options?: { id: string; label: string }[]
  fields?: Field[]
}

export interface BlockDef {
  type: string
  title: string
  hint?: string
  /** Suprogramuota konkretaus puslapio dalis: pridėti kitur ar pašalinti negalima */
  fixed?: boolean
  fields: Field[]
}

export interface Block {
  id: string
  type: string
  data: Data
}

export interface Seo {
  title: string
  description: string
  image?: SiteImage[]
}

export interface SitePage {
  id: string
  path: string
  title: string
  seo: Seo
  blocks: Block[]
}

/** keys – iš kurių senųjų laukų (website.json) paimti anksčiau Platformoje pakeistas reikšmes */
export interface PageDef extends Omit<SitePage, 'blocks'> {
  keys?: Record<string, string>
  blocks: (Block & { keys?: Record<string, string> })[]
}
