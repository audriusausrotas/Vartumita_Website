/** +370 602 42644 → tel:+37060242644 */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
