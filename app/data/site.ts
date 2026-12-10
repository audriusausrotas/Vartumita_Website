// Įmonės duomenys dabar – DB (useSite / useContent). Čia liko tik pagalbinė funkcija.

/** +370 602 42644 → tel:+37060242644 */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
