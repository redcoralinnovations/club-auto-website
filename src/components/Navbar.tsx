import { useEffect, useState } from 'react'
import { getEnquiryHref, getWhatsAppHref, brand } from '../data/brand'
import { BrandLink } from './BrandLink'

const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'Add-ons', href: '#modules' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const enquiryHref = getEnquiryHref(`Hello, I would like to know more about ${brand.productName}.`)
  const enquiryLabel = getWhatsAppHref() ? 'Chat on WhatsApp' : 'Book a demo'

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <BrandLink />

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>

        <div className="nav-actions">
          {enquiryHref && <a className="button button-primary nav-cta" href={enquiryHref}>{enquiryLabel} <span aria-hidden="true">↗</span></a>}
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
          {enquiryHref && <a className="button button-primary" href={enquiryHref}>{enquiryLabel} <span aria-hidden="true">↗</span></a>}
        </nav>
      )}
    </header>
  )
}
