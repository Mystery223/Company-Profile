import HeroSection from '@/components/sections/hero-section'
import ServicesSection from '@/components/sections/services-section'
import PortfolioSection from '@/components/sections/portfolio-section'
import TestimonialSection from '@/components/sections/testimonial-section'
import StatsSection from '@/components/sections/stats-section'
import CTASection from '@/components/sections/cta-section'

export default function Home() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <StatsSection />
      <TestimonialSection />
      <CTASection />
    </main>
  )
}
