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
    title: 'Keep track of your members',
    description: 'Mark attendance, Send instant notification on missed classes. Revisit attendance history when you need a clearer picture of participation over time.',
    image: screenshots.attendance,
    tag: 'Attendance',
  },
  {
    number: '03',
    title: 'Keep programmes moving',
    description: 'Set up training programmes and schedules, enrol members and manage class rosters from one straightforward workflow. Create courses, advanced training sessions, and special workshops for members to enroll and participate.',
    image: screenshots.programmes,
    tag: 'Programmes',
  },
  {
    number: '04',
    title: 'Member logins',
    description: 'Allow members to log in and update their details, track their progress and stay informed about club activities. They can enroll on programmes and classes directly through their account.',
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
        <p className="feature-intro"><span className="brand-highlight">{brand.productName}</span> was developed side-by-side with an active martial arts club. Because it was forged on the mat, the core workflow works seamlessly out of the box.</p>
        <p> However, we know no two schools are identical. Whether you run a traditional Taekwon-Do or Karate dojo, a modern BJJ academy, or a multi-location MMA gym, we can tailor the platform to match the exact way you operate. </p>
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
