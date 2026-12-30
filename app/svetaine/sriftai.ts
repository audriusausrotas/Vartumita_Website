// Šriftai, iš kurių klientas renkasi. Naujas šriftas – čia ir nuxt.config.ts „fonts“ (iš ten jis patenka į svetainės serverį).
export const fonts = [
  { id: 'noto-serif', label: 'Noto Serif' },
  { id: 'lora', label: 'Lora' },
  { id: 'playfair', label: 'Playfair Display' },
  { id: 'source-sans', label: 'Source Sans 3' },
  { id: 'open-sans', label: 'Open Sans' },
  { id: 'montserrat', label: 'Montserrat' },
]

/** Šrifto pavadinimas CSS'ui; nežinomas – numatytasis (main.css) */
export const fontOf = (id: string) => fonts.find((font) => font.id === id)?.label
