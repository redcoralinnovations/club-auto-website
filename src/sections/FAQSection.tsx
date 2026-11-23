import { brand } from '../data/brand'

const questions = [
  {
    question: `Who is ${brand.productName} for?`,
    answer: `<span className="brand-highlight">${brand.productName}</span> was originally developed for a martial arts club and can be customised for sports clubs, academies and other cultural clubs that want to manage their members, events and activities efficiently.`,
  },
  {
    question: 'How do I migrate from spreadsheets?',
    answer: 'You can import your existing data from spreadsheets into the platform. We will guide and support you during the migration process.',
  },
  {
    question: 'Will my data be GDPR compliant?',
    answer: 'Yes. We comply with GDPR regulations to ensure your data is handled securely and responsibly.',
  },
  {
    question: 'Can I change my plan or add modules later?',
    answer: 'Yes. You can upgrade your plan or add optional modules at any time. Contact us for assistance with plan changes and add-on pricing.',
  },
  {
    question: 'Are Grading and Event Management included?',
    answer: 'No. They are optional modules that can be added to any base plan. Contact us for add-on pricing and details.',
  },
  {
    question: 'Are taxes and event payment fees included?',
    answer: 'Tax treatment depends on your circumstances and is not specified here. Paid event tickets use Stripe, and third-party processing fees may apply. Contact us for exact details.',
  },
  {
    question: 'How does annual billing work?',
    answer: 'The annual price is shown as a monthly equivalent, with the full annual amount billed once per year. Contact us for renewal, cancellation and other contract terms.',
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="section faq-section">
      <div className="faq-intro">
        <p className="eyebrow">Good to know</p>
        <h2>Questions, answered.</h2>
        <p>Need details about your club or subscription? Get in touch and we can talk through it.</p>
      </div>
      <div className="faq-list">
        {questions.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>{item.question}<span className="faq-icon" aria-hidden="true" /></summary>
            <p dangerouslySetInnerHTML={{ __html: item.answer }}></p>
          </details>
        ))}
      </div>
    </section>
  )
}
