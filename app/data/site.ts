// Įmonės duomenys. Vėliau (CRM) – iš vartumitaServer; komponentai juos gauna per useSite().

export const site = {
  name: 'Vartumita, UAB',
  brand: 'Vartumita',
  companyCode: '305022605',
  vatCode: 'LT100012182017',
  director: 'Aleksandras Bražickas',
  phone: '+370 602 42644',
  email: 'info@vartumita.lt',
  address: {
    street: 'Baltų pr. 139-35',
    district: 'Šilainiai',
    postalCode: '48201',
    city: 'Kaunas',
  },
  facebook: 'https://www.facebook.com/Vartumita/',
  mapQuery: 'Baltų pr. 139, 48201 Kaunas',
} as const

export type Site = typeof site

/** +370 602 42644 → tel:+37060242644 */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
