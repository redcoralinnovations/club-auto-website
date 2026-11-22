import { useState } from 'react'
import { getEnquiryHref, brand } from '../data/brand'

type Plan = {
  name: string
  students: string
  monthly: number
  annualMonthly: number
  annualTotal: number
  audience: string
  popular?: boolean
}

const plans: Plan[] = [
  { name: 'Starter', students: 'Up to 50 active students', monthly: 29, annualMonthly: 24, annualTotal: 288, audience: 'Part-time and new single-site clubs' },
  { name: 'Club', students: '51-150 active students', monthly: 59, annualMonthly: 49, annualTotal: 588, audience: 'Established single-site clubs', popular: true },
  { name: 'Academy', students: '151 or more active students (unlimited)', monthly: 89, annualMonthly: 75, annualTotal: 900, audience: 'Busy single-site academies' },
]

export function PricingSection() {
  const [annual, setAnnual] = useState(false)
  const enquiryLabel = 'Ask about this plan'
  const customisationHref = getEnquiryHref(`I would like to discuss customising ${brand.productName} for my club.`)

  return (
    <section id="pricing" className="pricing-section">
      <div className="section">
        <div className="section-heading pricing-heading">
          <p className="eyebrow">Straightforward base plans</p>
          <h2>Choose the size that fits your club.</h2>
          <p>Core club management in every plan. Add Grading or Event Management when you need them.</p>
        </div>
        <div className="billing-control" role="group" aria-label="Billing frequency">
          <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
          <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>Annual <span>Save around 15%</span></button>
        </div>
        <div className="plan-grid">
          {plans.map((plan) => {
            const enquiryHref = getEnquiryHref(`Ask about the ${brand.productName} ${plan.name} plan`)
            return (
              <article className={`plan-card${plan.popular ? ' plan-card-popular' : ''}`} key={plan.name}>
                {plan.popular && <p className="popular-label">Recommended</p>}
                <p className="plan-name">{plan.name}</p>
                <p className="plan-audience">{plan.audience}</p>
                <p className="plan-price">
                  <span className="price-amount">£{annual ? plan.annualMonthly : plan.monthly}</span>
                  <span className="price-period">/month</span>
                </p>
                <p className="plan-billing">
                  {annual ? `£${plan.annualTotal} billed annually` : 'Billed monthly'}
                </p>
                <div className="plan-divider" />
                <p className="student-cap">{plan.students}</p>
                <p className="plan-included">All core club management features included</p>
                {enquiryHref && <a className={`button ${plan.popular ? 'button-primary' : 'button-outline'} plan-cta`} href={enquiryHref}>{enquiryLabel} <span aria-hidden="true">↗</span></a>}
              </article>
            )
          })}
        </div>
        <div className="pricing-footnote">
          <div>
            <p><strong>Optional add-ons:</strong> Grading and Event Management are priced separately. Contact us for add-on pricing.</p>
            <p><strong>Club-specific customisation:</strong> Tell us what your club needs and we can discuss the options. {customisationHref && <a className="text-link" href={customisationHref}>Ask about customisation <span aria-hidden="true">↗</span></a>}</p>
          </div>
          <p>Save around 15% with annual billing. Prices shown are base subscription prices in GBP; optional add-ons, taxes and third-party processing fees may be additional. Annual prices are billed once per year. Exact active-student terms and other subscription details are available from our team.</p>
        </div>
      </div>
    </section>
  )
}
