import { brand, getConfiguredUrl, getEnquiryHref } from '../data/brand'
import { BrandLink } from './BrandLink'

const currentYear = new Date().getFullYear()
const enquiryHref = getEnquiryHref()
const privacyHref = getConfiguredUrl(brand.privacyUrl)
const termsHref = getConfiguredUrl(brand.termsUrl)

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <BrandLink />
        <p>Club management, made clearer.</p>
        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          {enquiryHref && <a href={enquiryHref}>Contact</a>}
          {privacyHref && <a href={privacyHref}>Privacy</a>}
          {termsHref && <a href={termsHref}>Terms</a>}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {currentYear} {brand.companyName} </span>
        <span>Built for the people who keep clubs moving.</span>
      </div>
    </footer>
  )
}
