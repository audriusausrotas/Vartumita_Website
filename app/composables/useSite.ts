import { telHref } from '~/data/site'

/**
 * Įmonės duomenys (Nustatymai → Svetainės tekstai → Kontaktai ir rekvizitai). Getteriai – kad šablonuose
 * reikšmės būtų reaktyvios ir visada imamos iš ką tik nuskaitytų DB tekstų.
 */
export const useSite = () => {
  const { t } = useContent()

  return {
    get name() { return t('company.name') },
    get companyCode() { return t('company.companyCode') },
    get vatCode() { return t('company.vatCode') },
    get director() { return t('company.director') },
    get phone() { return t('company.phone') },
    get email() { return t('company.email') },
    get facebook() { return t('company.facebook') },
    get mapQuery() { return t('company.mapQuery') },
    get address() {
      return {
        street: t('company.street'),
        district: t('company.district'),
        postalCode: t('company.postalCode'),
        city: t('company.city'),
      }
    },
    get telHref() { return telHref(t('company.phone')) },
    get mailHref() { return `mailto:${t('company.email')}` },
    /** Baltų pr. 139-35, 48201 Kaunas – tušti dalykai praleidžiami */
    get fullAddress() {
      const city = [t('company.postalCode'), t('company.city')].filter(Boolean).join(' ')
      return [t('company.street'), city].filter(Boolean).join(', ')
    },
  }
}
