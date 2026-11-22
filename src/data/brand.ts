export const brand = {
  productName: 'clubauto',
  logoSrc: '/clubauto-logo.png',
  companyName: 'RedCoral Innovations',
  companyLogoSrc: '/rci-logo.png',
  bookingUrl: '',
  whatsappNumber: '447769832282',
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

export function getEmailHref(subject = `${brand.productName} enquiry`) {
  if (brand.salesEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brand.salesEmail)) {
    return `mailto:${brand.salesEmail}?subject=${encodeURIComponent(subject)}`
  }

  return undefined
}

export function getWhatsAppHref(message = `${brand.productName} enquiry`) {
  if (!/^[1-9]\d{7,14}$/.test(brand.whatsappNumber)) return undefined

  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function getEnquiryHref(subject = `${brand.productName} enquiry`) {
  return getWhatsAppHref(subject) ?? getConfiguredUrl(brand.bookingUrl) ?? getEmailHref(subject)
}
