import Header from '@/components/layout/Header'
import HeroSection from '@/components/sections/HeroSection'
import ServicesSection from '@/components/sections/ServicesSection'
import PortfolioSection from '@/components/sections/PortfolioSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import StatisticsSection from '@/components/sections/StatisticsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import CTASection from '@/components/sections/CTASection'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <HowItWorksSection />
      <StatisticsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
