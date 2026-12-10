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

## Struktūra

- `app/data/` – visas turinys: `site.ts` (įmonės duomenys), `services.ts` (paslaugų puslapiai), `gallery.ts` (galerijos kategorijos), `icons.ts` (SVG ikonos)
- `app/composables/useSite.ts` – įmonės duomenų šaltinis komponentams (vėliau – iš CRM / vartumitaServer)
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
PORT=3010 node .output/server/index.mjs   # arba per pm2
```

Prieš jį – nginx su vartumita.lt domenu (proxy_pass į tą portą).
