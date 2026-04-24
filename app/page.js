import Navbar       from '@/components/Navbar'
import Hero         from '@/components/Hero'
import StatsStrip   from '@/components/StatsStrip'
import Features     from '@/components/Features'
import HowItWorks   from '@/components/HowItWorks'
import Programs     from '@/components/Programs'
import Partners     from '@/components/Partners'
import Testimonials from '@/components/Testimonials'
import LeadForm     from '@/components/LeadForm'
import Footer       from '@/components/Footer'

/**
 * Landing page for Accredian Enterprise (partial clone).
 *
 * Sections rendered (top → bottom):
 *   1. Navbar        — sticky top nav with mobile hamburger
 *   2. Hero          — headline, CTA buttons, live dashboard card
 *   3. StatsStrip    — 4 headline KPIs (50K+ learners, 94% completion, etc.)
 *   4. Features      — 6-card platform capability grid
 *   5. HowItWorks    — 4-step process with mock dashboard visual
 *   6. Programs      — 4-card program catalog
 *   7. Partners      — academic partner pill strip (IITs, IIMs, XLRI, SP Jain)
 *   8. Testimonials  — 3 customer quote cards
 *   9. LeadForm      — lead capture form (BONUS) + calls /api/leads
 *  10. Footer        — brand blurb + link columns + copyright
 */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsStrip />
        <Features />
        <HowItWorks />
        <Programs />
        <Partners />
        <Testimonials />
        <LeadForm />
      </main>
      <Footer />
    </>
  )
}
