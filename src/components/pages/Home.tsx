import { Header } from '../layout/Header.jsx'
import { HeroSection } from '../sections/HeroSection'
import { FeaturesSection } from '../sections/FeaturesSection'
import { IntegrationsSection } from '../sections/IntegrationsSection'
import { PricingSection } from '../sections/PricingSection'
import { FAQSection } from '../sections/FAQSection'
import { Footer } from '../layout/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <IntegrationsSection />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  )
}
