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

/** Formatuotas tekstas: pastraipos (p), paantraštės (h, mažesnė – h3), sąrašai (ul, ol – po eilutę punktui) ir linija (hr, be eilučių) */
export interface RichNode {
  kind: 'p' | 'h' | 'h3' | 'ul' | 'ol' | 'hr'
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
  /** Straipsnis: seo.description – ir trumpas aprašymas sąraše */
  article?: boolean
  /** 2026-12-30 */
  date?: string
  cover?: SiteImage[]
  blocks: Block[]
}

/** Straipsnis sąraše (blokas „straipsniai“) */
export type ArticleCard = Pick<SitePage, 'path' | 'title' | 'date'> & { text: string; image?: SiteImage }

export interface MenuLink {
  title: string
  link: string
  children: { title: string; link: string }[]
}
