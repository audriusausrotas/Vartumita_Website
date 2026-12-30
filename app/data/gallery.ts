// Galerijos kategorijos ir pradinės nuotraukos (parenkamos pagal failo vardo pradžią iš images.generated.json). Galerija ir kategorijų
// pavadinimai redaguojami Platformoje: images.gallery, gallery.categories.<id>. Pakeitus pradines nuotraukas – atnaujinti ir Platformos
// clients/vartumita/website.json.

import { ownImageSrc } from '../utils/ownImageSrc'
import images from './images.generated.json'

export const galleryCategories: { id: string; prefix: string }[] = [
  { id: 'garazo-vartai', prefix: 'garazo-vartu-pvz-' },
  { id: 'kiemo-vartai', prefix: 'kiemo-vartai-ir-varteliai-' },
  { id: 'pramoniniai-vartai', prefix: 'pramoniniai-vartai-pvz-' },
  { id: 'kelio-uztvarai', prefix: 'kelio-uztvarai-pvz' },
  { id: 'tvoros', prefix: 'tvoros-pvz-' },
  { id: 'varteliai', prefix: 'varteliai-pvz-' },
]

export interface GalleryItem {
  src: string
  category: string
  /** Aprašymas; neįrašius – kategorijos pavadinimas (GalleryGrid) */
  alt: string
}

const num = (name: string) => Number(name.match(/(\d+)$/)?.[1] ?? 0)

export const galleryImages = galleryCategories.flatMap((cat) =>
  Object.keys(images)
    .filter((name) => name.startsWith(cat.prefix))
    .sort((a, b) => num(a) - num(b))
    .map((name) => ({ src: ownImageSrc(name), category: cat.id })),
)
