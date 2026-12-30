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

Puslapiai sudėti iš blokų. Klientas juos redaguoja Vartumitos sistemoje (Platforma, „Tinklapis“): keičia tekstus ir nuotraukas, prideda,
perkelia ir slepia blokus, kuria naujus puslapius ir straipsnius, keičia meniu, spalvą ir šriftus. Kokius blokus ir laukus galima redaguoti, aprašo ši svetainė (`/platforma.json`), o
Platforma atsiunčia tik tai, kas pakeista (`server/utils/content.ts`). Platformai neatsakant rodomas paskutinis gautas arba pradinis turinys.
Paskelbti pakeitimai matosi per kelias sekundes. Susitarimas su Platforma – jos README „Tinklapio redaktorius“.

**Naujas blokas:** įrašas `app/blokai/index.ts` (laukai) ir `app/blokai/<type>.vue` (išvaizda; laukai ateina kaip props). Įkėlus svetainę,
blokas redaktoriuje atsiranda pats. **Naujas laukas** bloke – taip pat, su `default`, jei tuščias netinka.
Meniu punktas į nepaskelbtą puslapį nerodomas; puslapis „Straipsniai“ atsiranda paskelbus pirmą straipsnį. Naujas šriftas –
`app/svetaine/sriftai.ts` ir `nuxt.config.ts`.
Puslapių ir blokų `id` bei laukų `key` nekeisti: pagal juos randami kliento pakeitimai.

Nustatymai: `NUXT_CONTENT_URL` – Platformos adresas (`…/api/website/content`), `NUXT_PUBLIC_PLATFORM_URL` – kieno redaktorius gali rodyti
peržiūrą; numatyti – `nuxt.config.ts`.

## Struktūra

- `app/svetaine/` – aprašas Platformai: `puslapiai.ts` (puslapiai ir pradinis turinys), `laukai.ts` (bendri laukai: meniu, spalva, šriftai, kontaktai)
- `app/blokai/` – blokai
- `app/pages/[...slug].vue` – visi puslapiai
- `app/composables/` – `useContent` (bendri laukai: `t('company.phone')`), `useSite` (įmonės duomenys), `usePageSeo`
- `app/data/` – ikonos, galerijos kategorijos
- `app/plugins/perziura.client.ts`, `app/utils/perziura.ts`, `server/middleware/perziura.ts` – redaktoriaus peržiūra
- `server/routes/` – `platforma.json`, `sitemap.xml`, `media`

## Paveiksliukai

Įkeltos Platformoje – `/media/…` (`server/routes/media` paima jas iš Platformos). Svetainės pačios – čia:

Originalai laikomi `images-src/` (į git nekeliami). `npm run images` sugeneruoja `public/img/<vardas>-<plotis>.webp`
(3 dydžiai pagal ilgesnę kraštinę: 480 / 960 / 1600 px) ir `app/data/images.generated.json` su matmenimis.
Komponente naudoti `<AppImage :src="..." alt="..." sizes="..." />` – srcset ir width/height sudedami automatiškai.

Naujas galerijos nuotraukas paprasčiau įkelti Platformoje.

## Diegimas

Įkėlus į `main`, „GitHub“ surenka svetainę ir įdiegia serveryje (`.github/workflows/deploy.yml`; Secrets – `VPS_IP`, `VPS_USERNAME`,
`VPS_SSH_KEY`). Nepasileidus nauja versija, serveris grąžina ankstesnę. Būklė ir versijos – Platformos valdymo skyde, „Tinklapiai“;
serverio paruošimas – Platformos README „Tinklapiai“.
