const format = new Intl.DateTimeFormat('lt-LT', { dateStyle: 'long', timeZone: 'UTC' })

/** 2026-12-30 → 2026 m. gruodžio 30 d. */
export const longDate = (date: string) => format.format(new Date(date))
