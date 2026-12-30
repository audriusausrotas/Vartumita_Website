// Svetainės nuotraukos (images.generated.json) adresas: mažiausias dydis, kuris dar tinka peržiūrai. Dydį puslapyje parenka AppImage.
import images from '../data/images.generated.json'

export const ownImageSrc = (name: string): string => {
  const widths = (images as Record<string, { widths: number[] }>)[name]?.widths ?? []
  return `/img/${name}-${widths.find((w) => w >= 400) ?? widths.at(-1)}.webp`
}
