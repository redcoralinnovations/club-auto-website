import { Analytics } from '@vercel/analytics/react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { FeaturesSection } from './sections/FeaturesSection'
import { HeroSection } from './sections/HeroSection'
import { HowItWorksSection } from './sections/HowItWorksSection'
import { ModulesSection } from './sections/ModulesSection'
import { PricingSection } from './sections/PricingSection'
import { TestimonialsSection } from './sections/TestimonialsSection'
import { FAQSection } from './sections/FAQSection'
import { DemoSection } from './sections/DemoSection'

function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ModulesSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <DemoSection />
      </main>
      <Footer />
      <Analytics />
    </div>
  )
}

export default App
