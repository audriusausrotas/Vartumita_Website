// Paslaugų puslapių struktūra: kokie puslapiai, ikonos, nuotraukos. Tekstai – DB (raktai service.<slug>.*),
// redaguojami Vartumitos nustatymuose. Kiekvienas įrašas = vienas puslapis /<slug> (pages/[slug].vue).
// Naujas puslapis: įrašas čia + jo laukai Platformos clients/vartumita/website.json.

import type { IconName } from './icons'

export interface ServiceSection {
  /** Inkaras (#kiemo-vartai) ir tekstų raktas service.<slug>.sections.<id>.* */
  id: string
  images: string[]
}

export interface ServicePage {
  slug: string
  /** Nuotraukos šalia įvado teksto */
  images: string[]
  /** Pvz. vartų puslapyje – ką apima paslauga (tekstas – service.<slug>.highlights.<id>) */
  highlights?: { id: string; icon: IconName }[]
  /** Pvz. vartų puslapyje – atskiros dalys su savo tekstu ir nuotraukomis */
  sections?: ServiceSection[]
}

export const services: ServicePage[] = [
  {
    slug: 'vartai',
    images: [],
    highlights: [
      { id: 'garazo-vartai', icon: 'garazo-vartai' },
      { id: 'kiemo-vartai', icon: 'kiemo-vartai' },
      { id: 'pramoniniai-vartai', icon: 'pramoniniai-vartai' },
      { id: 'greitaeigiai-vartai', icon: 'greitaeigiai-vartai' },
      { id: 'automatika', icon: 'automatika' },
      { id: 'remontas', icon: 'remontas' },
    ],
    sections: [
      { id: 'kiemo-vartai', images: ['kiemo-vartai-ir-varteliai-39', 'domofonai-ir-el-spynos-2'] },
      { id: 'garazo-vartai', images: ['garazo-vartu-pvz-3', 'garazo-vartu-pvz-7'] },
    ],
  },
  { slug: 'tvoros', images: ['tvoros-pvz-16', 'tvoros-pvz-19'] },
  { slug: 'krovimo-sistemos', images: ['greitaeigiai-pramoniniai-vartai'] },
  { slug: 'kelio-uztvarai', images: ['kelio-uztvarai-pvz'] },
  { slug: 'domofonai-ir-elektronines-spynos', images: ['domofonai-ir-el-spynos-2'] },
  { slug: 'iejimo-varteliai', images: ['vartai-tvoros-kelio-uztvarai-12', 'varteliai-pvz-3'] },
]

export const findService = (slug: string) => services.find((s) => s.slug === slug)
