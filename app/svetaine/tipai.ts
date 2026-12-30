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

/** Pasirinkimas. Redaktoriuje: color – spalvos langelis (#rrggbb, accent arba tint), sketch – maža schema */
export interface Choice {
  id: string
  label: string
  color?: string
  sketch?: string[]
  /** Ikonos piešinys (<svg …>); puslapis vietoj id gauna jį patį */
  icon?: string
}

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
  options?: Choice[]
  /** select: tinka ir sava spalva (#rrggbb) */
  custom?: boolean
  fields?: Field[]
}

export interface BlockDef {
  type: string
  title: string
  hint?: string
  /** Suprogramuota konkretaus puslapio dalis: pridėti kitur ar pašalinti negalima */
  fixed?: boolean
  /** Maža schema redaktoriui: eilutės iš dalių, raidė – kas joje, ilgis – plotis (Platformos README „Tinklapio redaktorius“) */
  sketch?: string[]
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
  /** Tik peržiūroje: paslėptas – atidaromas, bet meniu nerodomas */
  off?: boolean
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
