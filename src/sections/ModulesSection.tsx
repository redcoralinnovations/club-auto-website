import { ProductImage } from '../components/ProductImage'
import { getEnquiryHref, getWhatsAppHref } from '../data/brand'
import { screenshots } from '../data/screenshots'

const modules = [
  {
    id: 'grading',
    label: 'Optional add-on',
    title: 'Grading, organised from sign-up to promotion.',
    description: 'For martial arts clubs, manage a grading programme and member enrolment, organise groups and timeslots, and keep results and grade history with each member.',
    image: screenshots.grading,
    bullets: ['Group members and arrange seat layouts', 'Manage invitations and payment status', 'Record results, examiner notes and promotions'],
    subject: 'Ask about the ${brand.productName} Grading add-on',
  },
  {
    id: 'event-management',
    label: 'Optional add-on',
    title: 'Event Management for the days that bring everyone together.',
    description: 'Set up club events with ticket options, capacity and a public event page. Keep attendee details together and check tickets at the door.',
    image: screenshots.events,
    bullets: ['Create free or paid tickets and set capacity', 'Manage events, tickets and attendees', 'Check in guests with built in QR code scanner', ' Manage refunds'],
    subject: 'Ask about the ${brand.productName} Event Management add-on',
    note: 'Paid ticket handling uses Stripe. Third-party processing fees may apply.',
  },
]

export function ModulesSection() {
  const enquiryLabel = getWhatsAppHref() ? 'Ask about this add-on on WhatsApp' : 'Ask about this add-on'

  return (
    <section id="modules" className="section modules-section">
      <div className="section-heading">
        <p className="eyebrow">Optional modules</p>
        <h2>Add the tools your club needs.</h2>
        <p>Grading and Event Management are optional add-ons for clubs with those workflows. They are separate from the core subscription.</p>
      </div>
      <div className="module-list">
        {modules.map((module, index) => {
          const enquiryHref = getEnquiryHref(module.subject)
          return (
            <article id={module.id} className={`module-row${index % 2 ? ' module-row-reverse' : ''}`} key={module.id}>
              <div className="module-copy">
                <p className="module-label"><span /> {module.label}</p>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <ul className="check-list">
                  {module.bullets.map((bullet) => <li key={bullet}><span aria-hidden="true">✓</span>{bullet}</li>)}
                </ul>
                {module.note && <p className="module-note">{module.note}</p>}
                <p className="addon-price">Contact us for add-on pricing</p>
                {enquiryHref && <a className="text-link" href={enquiryHref}>{enquiryLabel} <span aria-hidden="true">↗</span></a>}
              </div>
              <ProductImage {...module.image} className="module-image" />
            </article>
          )
        })}
      </div>
    </section>
  )
}
