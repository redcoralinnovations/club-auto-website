import { ProductImage } from '../components/ProductImage'
import { screenshots } from '../data/screenshots'
import { brand } from '../data/brand'

const features = [
  {
    number: '01',
    title: 'Member details, all together',
    description: 'Keep member and guardian contact details, membership status, registrations and approvals, profile update requests, and insurance information together. Family accounts and member-facing views help everyone find the details they need.',
    image: screenshots.members,
    tag: 'Member records',
  },
  {
    number: '02',
    title: 'Track members attendance and progress',
    description: 'Mark attendance, Send instant notification on missed classes. Revisit attendance history when you need a clearer picture of participation over time.',
    image: screenshots.attendance,
    tag: 'Attendance',
  },
  {
    number: '03',
    title: 'Keep programmes moving',
    description: 'Set up training programmes and schedules, enrol members and manage class rosters from one straightforward workflow.',
    image: screenshots.programmes,
    tag: 'Programmes',
  },
  {
    number: '04',
    title: 'Member logins',
    description: 'Allow members to log in and access their profiles, view schedules, and manage their own information securely.',
    image: screenshots.signIn,
    tag: 'Member logins',
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="section features-section">
      <div className="section-heading">
        <p className="eyebrow">The day-to-day, made simpler</p>
        <h2>Customisable: Run your club, your way</h2>
        <p>{brand.productName} brings the everyday details of running a club into view, so you can spend less time piecing them together.</p>
      </div>
      <div className="feature-list">
        {features.map((feature, index) => (
          <article className={`feature-row${index % 2 ? ' feature-row-reverse' : ''}`} key={feature.number}>
            <div className="feature-copy">
              <span className="feature-number">{feature.number}</span>
              <p className="feature-tag">{feature.tag}</p>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
            <ProductImage {...feature.image} className="feature-image" />
          </article>
        ))}
      </div>
    </section>
  )
}
