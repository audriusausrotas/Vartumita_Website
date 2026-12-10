// Galerijos kategorijos. Nuotraukos parenkamos pagal failo vardo pradžią iš images.generated.json,
// todėl naujai nuotraukai užtenka įdėti ją į images-src/ ir paleisti `npm run images`.
// Kategorijų pavadinimai – DB (gallery.categories.<id>), redaguojami Vartumitos nustatymuose.

import images from './images.generated.json'

export interface GalleryCategory {
  id: string
  prefix: string
}

export const galleryCategories: GalleryCategory[] = [
  { id: 'garazo-vartai', prefix: 'garazo-vartu-pvz-' },
  { id: 'kiemo-vartai', prefix: 'kiemo-vartai-ir-varteliai-' },
  { id: 'pramoniniai-vartai', prefix: 'pramoniniai-vartai-pvz-' },
  { id: 'kelio-uztvarai', prefix: 'kelio-uztvarai-pvz' },
  { id: 'tvoros', prefix: 'tvoros-pvz-' },
  { id: 'varteliai', prefix: 'varteliai-pvz-' },
]

export interface GalleryItem {
  name: string
  category: string
  /** Aprašymas (kategorijos pavadinimas) – nustatomas GalleryGrid pagal DB tekstus */
  alt: string
}

const num = (name: string) => Number(name.match(/(\d+)$/)?.[1] ?? 0)

export const galleryImages: Omit<GalleryItem, 'alt'>[] = galleryCategories.flatMap((cat) =>
  Object.keys(images)
    .filter((name) => name.startsWith(cat.prefix))
    .sort((a, b) => num(a) - num(b))
    .map((name) => ({ name, category: cat.id })),
)
