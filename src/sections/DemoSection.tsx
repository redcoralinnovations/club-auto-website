import { brand, getEmailHref, getEnquiryHref, getWhatsAppHref } from '../data/brand'

export function DemoSection() {
  const enquiryHref = getEnquiryHref(`Hello, I would like to know more about ${brand.productName}.`)
  const emailHref = getEmailHref(`${brand.productName} enquiry`)
  const enquiryLabel = getWhatsAppHref() ? 'Chat on WhatsApp' : 'Book a demo'

  return (
    <section id="contact" className="contact-section">
      <div className="contact-content">
        <p className="eyebrow">See if it fits your club</p>
        <h2>A better view of your club starts here.</h2>
        <p>Talk with us about your members, programmes and the way your club runs.</p>
        {enquiryHref ? (
          <a className="button button-light" href={enquiryHref}>{enquiryLabel} <span aria-hidden="true">↗</span></a>
        ) : (
          <p className="contact-not-configured">
            Enquiries are not configured yet. Add a valid WhatsApp number, booking URL or sales email to the brand settings to enable this action.
          </p>
        )}
        {emailHref && <p className="contact-detail">Or email us: <a href={emailHref}>{brand.salesEmail}</a></p>}
      </div>
      <span className="contact-orbit contact-orbit-one" aria-hidden="true" />
      <span className="contact-orbit contact-orbit-two" aria-hidden="true" />
    </section>
  )
}
