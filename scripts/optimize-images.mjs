// Paveiksliukų optimizavimas: images-src/* → public/img/<vardas>-<plotis>.webp
// + app/data/images.generated.json (matmenys ir sugeneruoti pločiai, kad <AppImage> galėtų
// sudaryti srcset ir rezervuoti vietą be šokinėjimo).
//
// Paleidimas: npm run images
// Jau sugeneruoti failai praleidžiami; norint perdaryti viską: npm run images -- --force

import { existsSync } from 'node:fs'
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const SRC_DIR = 'images-src'
const OUT_DIR = 'public/img'
const MANIFEST = 'app/data/images.generated.json'
const WIDTHS = [480, 960, 1600]
const QUALITY = 72
const force = process.argv.includes('--force')

// Logotipui ir ikonai užtenka mažų dydžių
const CUSTOM_WIDTHS = {
  logotipas: [240, 480],
  'ico-2': [192, 512],
  'open-graph': [1200],
}

await mkdir(OUT_DIR, { recursive: true })

const files = (await readdir(SRC_DIR)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()
const manifest = {}

for (const file of files) {
  const name = parse(file).name
  const input = sharp(join(SRC_DIR, file), { failOn: 'none' }).rotate()
  const meta = await input.metadata()
  // .rotate() pritaiko EXIF orientaciją, todėl pasuktiems kadrams sukeičiam matmenis
  const swapped = (meta.orientation ?? 1) >= 5
  const width = swapped ? meta.height : meta.width
  const height = swapped ? meta.width : meta.height

  // Dydžiai skaičiuojami pagal ILGESNĘ kraštinę: stačias 1200×2600 kadras su „960“ tampa ~443×960,
  // o ne 960×2080. Faile ir srcset'e – tikrasis gautas plotis. Nedidinam.
  const longEdge = Math.max(width, height)
  const wanted = CUSTOM_WIDTHS[name] ?? WIDTHS
  const widths = [...new Set(wanted.map((edge) => Math.round((width * Math.min(edge, longEdge)) / longEdge)))]

  for (const w of widths) {
    const out = join(OUT_DIR, `${name}-${w}.webp`)
    if (!force && existsSync(out)) continue
    await input.clone().resize({ width: w }).webp({ quality: QUALITY, effort: 6, smartSubsample: true }).toFile(out)
  }

  manifest[name] = { width, height, widths }
}

// Favicon ir OG paveiksliukas – fiksuotais vardais, kad nuorodos būtų paprastos
await sharp(join(SRC_DIR, 'ico-2.png')).resize(48, 48, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('public/favicon.png')
await sharp(join(SRC_DIR, 'ico-2.png')).resize(180, 180, { fit: 'contain', background: '#ffffff' }).png().toFile('public/apple-touch-icon.png')
await sharp(join(SRC_DIR, 'open-graph.jpg')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile('public/og.jpg')

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`Paruošta: ${files.length} paveiksliukų → ${OUT_DIR}`)
