// Blokai, iš kurių dedami puslapiai. Vienas blokas – įrašas čia (kokius laukus klientas redaguoja) ir <type>.vue šalia (kaip jis atrodo;
// laukai ateina kaip props). Naujas blokas: pridėti abu ir įkelti – Platforma jį pamatys pati.
import type { IconName } from '../data/icons'
import { DARK_BACKGROUND } from '../utils/spalvos'
import type { BlockDef, Field } from '../svetaine/tipai'

const iconLabels: Partial<Record<IconName, string>> = {
  'garazo-vartai': 'Garažo vartai',
  'kiemo-vartai': 'Kiemo vartai',
  'pramoniniai-vartai': 'Pramoniniai vartai',
  'greitaeigiai-vartai': 'Greitaeigiai vartai',
  'krovimo-sistemos': 'Krovimo sistemos',
  'iejimo-varteliai': 'Įėjimo varteliai',
  automatika: 'Automatika',
  'kelio-uztvarai': 'Kelio užtvarai',
  domofonai: 'Domofonai',
  remontas: 'Remontas',
  tvoros: 'Tvoros',
  kontaktai: 'Pokalbis',
}

const icon: Field = { key: 'icon', label: 'Ikona', type: 'select', options: Object.entries(iconLabels).map(([id, label]) => ({ id, label })) }
const eyebrow: Field = { key: 'eyebrow', label: 'Užrašas virš antraštės', type: 'text' }
const title: Field = { key: 'title', label: 'Antraštė', type: 'text' }
const text: Field = { key: 'text', label: 'Tekstas', type: 'rich' }
const button: Field = { key: 'button', label: 'Mygtuko užrašas', type: 'text', hint: 'Tuščias – mygtuko nėra' }
const link: Field = { key: 'link', label: 'Mygtuko nuoroda', type: 'link' }
const contactLine: Field = { key: 'contactLine', label: 'Rodyti sakinį „Dėl kainų skambinkite…“', type: 'bool' }
const background: Field = { key: 'background', label: 'Fonas', type: 'select', custom: true, options: [
  { id: 'white', label: 'Baltas', color: '#ffffff' },
  { id: 'mist', label: 'Pilkas', color: '#eff2f6' },
  { id: 'tint', label: 'Švelnus', color: 'tint' },
  { id: 'accent', label: 'Įmonės', color: 'accent' },
  { id: 'dark', label: 'Tamsus', color: DARK_BACKGROUND },
] }
/** Bloko stilius: [id, pavadinimas, schema]; pirmasis – numatytasis */
const look = (...options: [string, string, string[]][]): Field => ({ key: 'look', label: 'Stilius', type: 'select', options: options.map(([id, label, sketch]) => ({ id, label, sketch })) })

export const blocks: BlockDef[] = [
  {
    type: 'virsus',
    title: 'Viršus',
    sketch: ['dd', 'b'],
    hint: 'Didelė antraštė tamsiame fone arba ant nuotraukos',
    fields: [{ ...title, required: true }, { key: 'image', label: 'Nuotrauka', type: 'images', max: 1, hint: 'Be nuotraukos – siaura tamsi juosta' }, button, link],
  },
  {
    type: 'tekstas',
    title: 'Tekstas',
    sketch: ['h', 't', 'b'],
    hint: 'Antraštė ir tekstas per vidurį',
    fields: [eyebrow, title, text, contactLine, button, link, background],
  },
  {
    type: 'ilgas-tekstas',
    title: 'Ilgas tekstas',
    sketch: ['h', 't', 't'],
    hint: 'Straipsnio ar taisyklių tekstas su paantraštėmis, sąrašais ir nuorodomis',
    fields: [text],
  },
  {
    type: 'korteles',
    title: 'Kortelės',
    sketch: ['h', 'c c c'],
    hint: 'Paslaugos ar privalumai su ikonomis ir nuorodomis',
    fields: [
      look(['cards', 'Kortelės', ['c c c']], ['rows', 'Eilutės', ['o ttt', 'o ttt']], ['tiles', 'Plytelės', ['d d d', 'd d d']], ['numbers', 'Sunumeruota', ['n n n', 't t t']]),
      eyebrow,
      title,
      text,
      contactLine,
      { key: 'perRow', label: 'Vienoje eilėje', type: 'select', options: [{ id: '3', label: '3' }, { id: '4', label: '4' }] },
      background,
      { key: 'button', label: 'Kortelių mygtukas', type: 'text', default: 'Plačiau' },
      {
        key: 'items',
        label: 'Kortelės',
        type: 'group',
        max: 24,
        fields: [{ ...title, label: 'Pavadinimas', required: true }, icon, { key: 'text', label: 'Aprašymas', type: 'textarea' }, { key: 'link', label: 'Nuoroda', type: 'link' }],
      },
    ],
  },
  {
    type: 'tekstas-foto',
    title: 'Tekstas su nuotraukomis',
    sketch: ['t i'],
    hint: 'Tekstas vienoje pusėje, nuotraukos kitoje',
    fields: [
      look(['split', 'Greta', ['t i']], ['panel', 'Ant nuotraukos', ['c ii']], ['wide', 'Per visą plotį', ['i', 'h tt']]),
      title,
      text,
      { key: 'images', label: 'Nuotraukos', type: 'images', max: 6 },
      { key: 'side', label: 'Nuotraukos', type: 'select', options: [{ id: 'right', label: 'Dešinėje' }, { id: 'left', label: 'Kairėje' }] },
      background,
      contactLine,
      button,
      { ...link, default: '#susisiekti' },
      { key: 'anchor', label: 'Vietos vardas nuorodoms', type: 'text', hint: 'Pvz. „kiemo-vartai“ – tada nuoroda /vartai#kiemo-vartai atveria būtent šią vietą' },
    ],
  },
  {
    type: 'privalumai',
    title: 'Ikonų eilė',
    sketch: ['o o o o'],
    hint: 'Trumpi užrašai su ikonomis',
    fields: [{ key: 'items', label: 'Ikonos', type: 'group', max: 12, fields: [{ ...title, label: 'Užrašas', required: true }, icon] }],
  },
  {
    type: 'nuotraukos',
    title: 'Nuotraukos',
    sketch: ['i i i', 'i i i'],
    hint: 'Nuotraukų tinklelis, paspaudus – per visą ekraną',
    fields: [
      look(['grid', 'Kvadratai', ['i i i', 'i i i']], ['masonry', 'Natūralios', ['i ii', 'ii i']], ['strip', 'Slenkama juosta', ['ii ii i', 'b']]),
      title,
      { key: 'images', label: 'Nuotraukos', type: 'images', max: 60 },
      background,
    ],
  },
  {
    type: 'galerija',
    title: 'Galerija su kategorijomis',
    sketch: ['b b b', 'i i i', 'i i i'],
    hint: 'Atlikti darbai, filtruojami pagal kategoriją',
    fields: [
      { key: 'text', label: 'Tekstas virš nuotraukų', type: 'rich' },
      contactLine,
      {
        key: 'images',
        label: 'Nuotraukos',
        type: 'images',
        // pavadinimai – bendri laukai (svetaine/laukai.ts)
        options: ['garazo-vartai', 'kiemo-vartai', 'pramoniniai-vartai', 'kelio-uztvarai', 'tvoros', 'varteliai'].map((id) => ({ id, label: `gallery.categories.${id}` })),
      },
    ],
  },
  {
    type: 'straipsniai',
    title: 'Straipsniai',
    sketch: ['h', 'p p p'],
    hint: 'Straipsnių sąrašas, naujausi – pradžioje. Kol straipsnių nėra, nerodomas',
    fields: [title, { key: 'show', label: 'Kiek rodyti', type: 'select', options: [{ id: 'all', label: 'Visus' }, { id: '3', label: '3 naujausius' }] }, background],
  },
  {
    type: 'duk',
    title: 'Dažni klausimai',
    sketch: ['h', 'l', 'l', 'l'],
    hint: 'Klausimai, kurių atsakymai atsiskleidžia',
    fields: [
      { ...title, default: 'Dažniausiai užduodami klausimai' },
      background,
      { key: 'items', label: 'Klausimai', type: 'group', max: 30, fields: [{ key: 'question', label: 'Klausimas', type: 'text', required: true }, { key: 'answer', label: 'Atsakymas', type: 'rich' }] },
    ],
  },
  {
    type: 'atsiliepimai',
    title: 'Atsiliepimai',
    sketch: ['h', 'q q q'],
    hint: 'Ką sako klientai',
    fields: [
      look(['cards', 'Kortelės', ['q q q']], ['strip', 'Slenkama juosta', ['qq qq q', 'b']], ['quotes', 'Didelės citatos', ['h', 't', 'h']], ['rows', 'Eilutės', ['h ttt', 'h ttt']]),
      { ...title, default: 'Klientų atsiliepimai' },
      background,
      { key: 'items', label: 'Atsiliepimai', type: 'group', max: 24, fields: [{ key: 'name', label: 'Vardas', type: 'text' }, { key: 'text', label: 'Atsiliepimas', type: 'textarea', required: true }] },
    ],
  },
  {
    type: 'juosta',
    title: 'Mygtuko juosta',
    sketch: ['x', 'd', 'x'],
    hint: 'Ryški juosta su raginimu ir mygtuku',
    fields: [{ ...title, required: true }, { ...text, type: 'textarea' }, button, link],
  },
  {
    type: 'susisiekti',
    title: 'Susisiekite su mumis',
    sketch: ['h', 'o o'],
    hint: 'Telefonas ir el. paštas. Užrašai – „Bendri tekstai“, numeris – „Kontaktai ir rekvizitai“',
    fields: [],
  },
  {
    type: 'kontaktai',
    title: 'Kontaktai ir darbo laikas',
    sketch: ['tt f'],
    hint: 'Telefonas, el. paštas ir adresas iš „Kontaktai ir rekvizitai“',
    fields: [
      { key: 'phoneLabel', label: 'Užrašas: telefonas', type: 'text', default: 'Telefonas' },
      { key: 'emailLabel', label: 'Užrašas: el. paštas', type: 'text', default: 'El. paštas' },
      { key: 'addressLabel', label: 'Užrašas: adresas', type: 'text', default: 'Adresas' },
      { key: 'hours', label: 'Darbo laikas', type: 'textarea', hint: 'Pvz. „I–V 8:00–17:00“. Tuščias – nerodomas' },
      { key: 'hoursLabel', label: 'Užrašas virš darbo laiko', type: 'text', default: 'Darbo laikas' },
    ],
  },
  { type: 'zemelapis', title: 'Žemėlapis', sketch: ['m'], hint: 'Įmonės vieta „Google“ žemėlapyje (adresas – „Kontaktai ir rekvizitai“)', fields: [] },
]
