// Bloko fonas: paruoštas arba sava spalva (#rrggbb). Teksto ir rėmelių spalvos parenkamos taip, kad ant bet kokio fono būtų įskaitomos.

const HEX = /^#[0-9a-f]{6}$/
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number]
const luminance = (hex: string) => {
  const [r, g, b] = rgb(hex).map((c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4)) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
/** Spalvos a dalis (0–1) spalvoje b */
const mix = (a: string, b: string, part: number) => {
  const [x, y] = [rgb(a), rgb(b)]
  return `#${x.map((c, i) => Math.round(c * part + y[i]! * (1 - part)).toString(16).padStart(2, '0')).join('')}`
}

export const DARK_BACKGROUND = '#2b2d33'
const TEXT = '#1d1f24'

/** Fono ir ant jo esančio turinio spalvos; undefined – įprastas šviesus fonas */
export const backgroundColors = (id: string, accent: string) => {
  const color = ({ tint: mix(accent, '#ffffff', 0.12), accent, dark: DARK_BACKGROUND } as Record<string, string>)[id] ?? id
  if (!HEX.test(color)) return
  const strong = contrast(color, '#ffffff') >= contrast(color, TEXT) ? '#ffffff' : TEXT
  // blankesnis tekstas – tik jei ant šio fono dar įskaitomas
  const softer = (part: number) => (contrast(mix(strong, color, part), color) >= 4.5 ? mix(strong, color, part) : strong)
  // pagrindinė spalva ant panašaus fono nesimatytų
  const line = contrast(color, accent) >= 2.2 ? accent : strong
  return { color, strong, text: softer(0.9), muted: softer(0.75), line, onLine: contrast(line, '#ffffff') >= 2.5 ? '#ffffff' : TEXT }
}
