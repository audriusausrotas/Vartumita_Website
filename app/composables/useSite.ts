import { site, telHref } from '~/data/site'

/**
 * Įmonės duomenys komponentams. Kol kas – iš data/site.ts; kai atsiras CRM,
 * čia keisis tik šaltinis (useAsyncData į vartumitaServer), komponentai liks tie patys.
 */
export const useSite = () => ({
  ...site,
  telHref: telHref(site.phone),
  mailHref: `mailto:${site.email}`,
  fullAddress: `${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
})
