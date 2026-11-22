import { ProductImage } from '../components/ProductImage'
import { brand, getEnquiryHref } from '../data/brand'
import { screenshots } from '../data/screenshots'

export function HeroSection() {
  const enquiryHref = getEnquiryHref('Book a ClubAuto demo')

  return (
    <section className="hero" id="top">
      <div className="hero-content">
        <p className="eyebrow"><span className="eyebrow-dot" /> Club management for active communities</p>
        <h1>{brand.productName}: sports club management, <em>all in one place.</em></h1>
        <p className="hero-copy">
          Keep member records, attendance and club programmes together in one clear place.
        </p>
        <div className="hero-actions">
          {enquiryHref && <a className="button button-primary" href={enquiryHref}>Book a demo <span aria-hidden="true">↗</span></a>}
          <a className="button button-outline" href="#pricing">See pricing <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-note">For independent sports clubs, martial arts schools and academies.</p>
      </div>
      <div className="hero-product" aria-label="ClubAuto product preview">
        <ProductImage {...screenshots.dashboard} className="hero-image" loading="eager" />
      </div>
      <a className="scroll-cue" href="#features"><span aria-hidden="true">↓</span> A clearer view of your club</a>
    </section>
  )
}
