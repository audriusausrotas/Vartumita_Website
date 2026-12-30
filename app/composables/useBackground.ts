/** Bloko „Fonas“ → sekcijos klasė ar spalvos (main.css kintamieji); baltos kortelės ant spalvoto fono – klasė „paper“ */
export const useBackground = (value: () => string) => {
  const { t } = useContent()
  return computed(() => {
    if (value() === 'mist') return { class: 'bg-mist' }
    const accent = t('theme.color')
    const colors = value() !== 'white' && backgroundColors(value(), /^#[0-9a-f]{6}$/.test(accent) ? accent : '#ff3a22')
    if (!colors) return {}
    return {
      class: 'text-ink',
      style: {
        backgroundColor: colors.color,
        '--color-dark': colors.strong,
        '--color-ink': colors.text,
        '--color-ink-muted': colors.muted,
        '--color-brand-bright': colors.line,
        '--color-brand': colors.line,
        '--on-brand': colors.onLine,
      },
    }
  })
}
