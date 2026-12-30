# Vartumita – svetainė (vartumita.lt)

Nuxt 4 (SSR) + Tailwind CSS v4. Turinys perkeltas iš senos Duda svetainės, be kontaktų formos ir be slinkimo animacijų.

## Komandos

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # produkcinis build → .output/
npm run typecheck  # vue-tsc tipų patikra
npm run images     # paveiksliukų optimizavimas (žr. žemiau)
```

## Turinys

Visi tekstai, nuotraukos, galerija, skelbimas viršuje, pagrindinė spalva, kontaktai, rekvizitai ir SEO redaguojami Vartumitos sistemoje
(Platforma, „Tinklapis“). Laukų sąrašas ir numatytosios reikšmės – Platformos `clients/vartumita/website.json`.

Svetainė juos skaito (`server/utils/content.ts` → `/api/content`) kiekvieno puslapio užkrovimo metu, be cache – pakeitimas matosi iškart.
Jei sistema trumpam nepasiekiama, rodomi paskutiniai sėkmingai nuskaityti tekstai; jei jų dar nėra (procesas ką tik paleistas) –
503 „Svetainė laikinai nepasiekiama“ (noindex).

Komponentuose: `const { t, list, images } = useContent()` → `t('home.hero.title')`, `list('home.about.paragraphs')`,
`images('home.hero', [ownImage('…')])` (antras parametras – svetainės nuotraukos, kol Platformoje tokio lauko nėra).
Naujas tekstas: pridėti lauką `website.json` (Platformoje), tada naudoti jo raktą svetainėje.

Nustatymas: `NUXT_CONTENT_URL` – tekstų adresas (`…/api/website/content`), numatytas – `nuxt.config.ts`.

## Struktūra

- `app/data/` – struktūra, ne tekstai: `services.ts` (paslaugų puslapių pradinės nuotraukos, ikonos), `gallery.ts` (galerijos kategorijos ir pradinės nuotraukos), `icons.ts` (SVG ikonos)
- `app/composables/useContent.ts`, `useSite.ts`, `usePageSeo.ts` – tekstai, įmonės duomenys ir SEO iš DB
- `app/pages/[slug].vue` – vienas šablonas visiems paslaugų puslapiams (`/vartai`, `/tvoros`, …)
- `app/components/` – bendri komponentai (`BaseButton`, `SectionHeading`, `PageHero`, `ServiceCard`, `MediaBlock`, `AppImage`, …)
- `server/routes/sitemap.xml.ts` – sitemap

## Paveiksliukai

Įkeltos Platformoje – `/media/…` (`server/routes/media` paima jas iš Platformos). Svetainės pačios – čia:

Originalai laikomi `images-src/` (į git nekeliami). `npm run images` sugeneruoja `public/img/<vardas>-<plotis>.webp`
(3 dydžiai pagal ilgesnę kraštinę: 480 / 960 / 1600 px) ir `app/data/images.generated.json` su matmenimis.
Komponente naudoti `<AppImage :src="..." alt="..." sizes="..." />` – srcset ir width/height sudedami automatiškai.

Naujas galerijos nuotraukas paprasčiau įkelti Platformoje. Pakeitus pradines nuotraukas čia, atnaujinti ir Platformos
`clients/vartumita/website.json`.

## Diegimas

Įkėlus į `main`, „GitHub“ surenka svetainę ir įdiegia serveryje (`.github/workflows/deploy.yml`; Secrets – `VPS_IP`, `VPS_USERNAME`,
`VPS_SSH_KEY`). Nepasileidus nauja versija, serveris grąžina ankstesnę. Būklė ir versijos – Platformos valdymo skyde, „Tinklapiai“;
serverio paruošimas – Platformos README „Tinklapiai“.
