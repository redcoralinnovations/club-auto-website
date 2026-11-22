const steps = [
  {
    number: '01',
    title: 'Add your club details',
    description: 'Set up your club information and the programmes you run.',
  },
  {
    number: '02',
    title: 'Bring members together',
    description: 'Create member records, add family details and manage registrations.',
  },
  {
    number: '03',
    title: 'Manage sessions',
    description: 'Use schedules, rosters and attendance registers for your regular training.',
  },
]

export function HowItWorksSection() {
  return (
    <section className="how-section">
      <div className="section section-inner">
        <div className="section-heading">
          <p className="eyebrow">A clear place to start</p>
          <h2>From club details to class register.</h2>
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
