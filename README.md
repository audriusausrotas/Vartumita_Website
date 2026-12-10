# Vartumita – svetainė (vartumita.lt)

Nuxt 4 (SSR) + Tailwind CSS v4. Turinys perkeltas iš senos Duda svetainės, be kontaktų formos ir be slinkimo animacijų.

## Komandos

```bash
npm install
NUXT_MONGODB_URI=mongodb://... npm run dev   # http://localhost:3000
npm run build      # produkcinis build → .output/
npm run typecheck  # vue-tsc tipų patikra
npm run images     # paveiksliukų optimizavimas (žr. žemiau)
```

## Tekstai iš duomenų bazės

Visi tekstai, kontaktai, rekvizitai ir SEO pavadinimai/aprašymai redaguojami Vartumitos programoje
(Nustatymai → Svetainė → Svetainės tekstai) ir saugomi MongoDB kolekcijoje `websiteContent` (vienas dokumentas, `values`).
Laukų sąrašas ir numatytieji tekstai – `vartumitaServer/data/websiteFields.ts`; serveris paleidžiamas pirmas ir sukuria trūkstamus laukus.

Svetainė skaito DB tiesiogiai (`server/utils/content.ts` → `/api/content`) kiekvieno puslapio užkrovimo metu, be cache –
pakeitimas matosi iškart. Jei DB trumpam nepasiekiama, rodomi paskutiniai sėkmingai nuskaityti tekstai;
jei jų dar nėra (procesas ką tik paleistas) – 503 „Svetainė laikinai nepasiekiama“ (noindex).

Komponentuose: `const { t, list } = useContent()` → `t('home.hero.title')`, `list('home.about.paragraphs')`.
Naujas tekstas: pridėti lauką `websiteFields.ts` (serveryje), tada naudoti jo raktą svetainėje.

Nustatymas: `NUXT_MONGODB_URI` – ta pati DB kaip vartumitaServer. Rekomenduojama atskiras MongoDB vartotojas,
turintis tik `read` teisę (užtenka kolekcijos `websiteContent`).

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

## Paleidimas VPS

```bash
npm ci && npm run build
PORT=3013 NUXT_MONGODB_URI=mongodb://... node .output/server/index.mjs   # arba per pm2
# 3010–3012 jau užima vartumita programa, API ir socket
```

Prieš jį – nginx su vartumita.lt domenu (proxy_pass į tą portą).
