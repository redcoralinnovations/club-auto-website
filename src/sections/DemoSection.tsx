import { brand, getEnquiryHref } from '../data/brand'

export function DemoSection() {
  const enquiryHref = getEnquiryHref('Book a ClubAuto demo')

  return (
    <section id="contact" className="contact-section">
      <div className="contact-content">
        <p className="eyebrow">See if it fits your club</p>
        <h2>A better view of your club starts here.</h2>
        <p>Talk with us about your members, programmes and the way your club runs.</p>
        {enquiryHref ? (
          <a className="button button-light" href={enquiryHref}>Book a demo <span aria-hidden="true">↗</span></a>
        ) : (
          <p className="contact-not-configured">
            Demo enquiries are not configured yet. Add a valid booking URL or sales email to the brand settings to enable this action.
          </p>
        )}
        {brand.salesEmail && <p className="contact-detail">{brand.salesEmail}</p>}
      </div>
      <span className="contact-orbit contact-orbit-one" aria-hidden="true" />
      <span className="contact-orbit contact-orbit-two" aria-hidden="true" />
    </section>
  )
}
