// Galerijos kategorijos. Nuotraukos parenkamos pagal failo vardo pradžią iš images.generated.json,
// todėl naujai nuotraukai užtenka įdėti ją į images-src/ ir paleisti `npm run images`.

import images from './images.generated.json'

export interface GalleryCategory {
  id: string
  title: string
  caption: string
  prefix: string
}

export const galleryCategories: GalleryCategory[] = [
  { id: 'garazo-vartai', title: 'Garažo vartai', caption: 'Garažo vartų gamyba ir montavimas', prefix: 'garazo-vartu-pvz-' },
  { id: 'kiemo-vartai', title: 'Kiemo vartai ir varteliai', caption: 'Kiemo vartai ir varteliai', prefix: 'kiemo-vartai-ir-varteliai-' },
  { id: 'pramoniniai-vartai', title: 'Pramoniniai vartai', caption: 'Pramoniniai vartai', prefix: 'pramoniniai-vartai-pvz-' },
  { id: 'kelio-uztvarai', title: 'Kelio užtvarai', caption: 'Kelio užtvarai', prefix: 'kelio-uztvarai-pvz' },
  { id: 'tvoros', title: 'Tvoros', caption: 'Tvorų gamyba ir montavimas', prefix: 'tvoros-pvz-' },
  { id: 'varteliai', title: 'Varteliai', caption: 'Varteliai', prefix: 'varteliai-pvz-' },
]

export interface GalleryItem {
  name: string
  category: string
  alt: string
}

const num = (name: string) => Number(name.match(/(\d+)$/)?.[1] ?? 0)

export const galleryItems: GalleryItem[] = galleryCategories.flatMap((cat) =>
  Object.keys(images)
    .filter((name) => name.startsWith(cat.prefix))
    .sort((a, b) => num(a) - num(b))
    .map((name) => ({ name, category: cat.id, alt: cat.caption })),
)
