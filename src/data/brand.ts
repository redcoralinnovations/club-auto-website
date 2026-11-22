export const brand = {
  productName: 'ClubAuto',
  logoSrc: '/clubauto-logo.png',
  companyName: 'RedCoral Innovations',
  companyLogoSrc: '/rci-logo.png',
  bookingUrl: '',
  salesEmail: 'hello@redcoralinnovations.com',
  privacyUrl: '',
  termsUrl: '',
} as const

export function getConfiguredUrl(value: string) {
  if (!value) return undefined

  try {
    const url = new URL(value)
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href
  } catch {
    return undefined
  }

  return undefined
}

export function getEnquiryHref(subject = 'ClubAuto enquiry') {
  const bookingHref = getConfiguredUrl(brand.bookingUrl)
  if (bookingHref) return bookingHref

  if (brand.salesEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brand.salesEmail)) {
    return `mailto:${brand.salesEmail}?subject=${encodeURIComponent(subject)}`
  }

  return undefined
}
