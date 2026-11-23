const steps = [
  {
    number: '01',
    title: 'Setup your club',
    description: 'Add your club information and the programmes you run.',
  },
  {
    number: '02',
    title: 'Bring members together',
    description: 'Create member records, add family details and manage registrations.',
  },
  {
    number: '03',
    title: 'Manage sessions',
    description: 'Enroll members into training sessions and track their progress.'
  },
]

export function HowItWorksSection() {
  return (
    <section className="how-section">
      <div className="section section-inner">
        <div className="section-heading">
          <p className="eyebrow">A clear place to start</p>
          <h2>Simple onboarding process</h2>
        </div>
        <ol className="steps">
          {steps.map((step) => (
            <li className="step" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
