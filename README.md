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

## Tekstai

Visi tekstai, kontaktai, rekvizitai ir SEO pavadinimai/aprašymai redaguojami Vartumitos sistemoje (Platforma, Nustatymai → Svetainė).
Laukų sąrašas ir numatytieji tekstai – Platformos `clients/vartumita/website.json`.

Svetainė juos skaito (`server/utils/content.ts` → `/api/content`) kiekvieno puslapio užkrovimo metu, be cache – pakeitimas matosi iškart.
Jei sistema trumpam nepasiekiama, rodomi paskutiniai sėkmingai nuskaityti tekstai; jei jų dar nėra (procesas ką tik paleistas) –
503 „Svetainė laikinai nepasiekiama“ (noindex).

Komponentuose: `const { t, list } = useContent()` → `t('home.hero.title')`, `list('home.about.paragraphs')`.
Naujas tekstas: pridėti lauką `website.json` (Platformoje), tada naudoti jo raktą svetainėje.

Nustatymas: `NUXT_CONTENT_URL` – tekstų adresas (`…/api/website/content`), numatytas – `nuxt.config.ts`.

## Struktūra

- `app/data/` – struktūra, ne tekstai: `services.ts` (paslaugų puslapių nuotraukos, ikonos), `gallery.ts` (galerijos kategorijos ir nuotraukos), `icons.ts` (SVG ikonos)
- `app/composables/useContent.ts`, `useSite.ts`, `usePageSeo.ts` – tekstai, įmonės duomenys ir SEO iš DB
- `app/pages/[slug].vue` – vienas šablonas visiems paslaugų puslapiams (`/vartai`, `/tvoros`, …)
- `app/components/` – bendri komponentai (`BaseButton`, `SectionHeading`, `PageHero`, `ServiceCard`, `MediaBlock`, `AppImage`, …)
- `server/routes/sitemap.xml.ts` – sitemap

## Paveiksliukai

Originalai laikomi `images-src/` (į git nekeliami). `npm run images` sugeneruoja `public/img/<vardas>-<plotis>.webp`
(3 dydžiai pagal ilgesnę kraštinę: 480 / 960 / 1600 px) ir `app/data/images.generated.json` su matmenimis.
Komponente naudoti `<AppImage name="..." alt="..." sizes="..." />` – srcset ir width/height sudedami automatiškai.

Nauja galerijos nuotrauka: įdėti į `images-src/` su kategorijos priešdėliu (pvz. `tvoros-pvz-22.jpg`) ir paleisti `npm run images`.

## Diegimas

Įkėlus į `main`, „GitHub“ surenka svetainę ir įdiegia serveryje (`.github/workflows/deploy.yml`; Secrets – `VPS_IP`, `VPS_USERNAME`,
`VPS_SSH_KEY`). Nepasileidus nauja versija, serveris grąžina ankstesnę. Būklė ir versijos – Platformos valdymo skyde, „Tinklapiai“;
serverio paruošimas – Platformos README „Tinklapiai“.
