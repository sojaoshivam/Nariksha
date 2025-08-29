import { Hero } from "@/components/Hero/Hero"
import { ChangingWorldSection } from "@/components/Sections/ChangingWorld/ChangingWorld"
import { VisualStory } from "@/components/Sections/VisualStory/VisualStory"
import { Solutions } from "@/components/Sections/Solutions/Solutions"
import { Testimonials } from "@/components/Sections/Testimonials/Testimonials"
import { Impact } from "@/components/Sections/Impact/Impact"
import { Achievements } from "@/components/Sections/Achievements/Achievements"
import { ContactCard } from "@/components/Contact/ContactCard"
import { Navbar } from "@/components/Nav/Navbar"
import { Footer } from "@/components/Footer/Footer"
import { CTAWhatsApp } from "@/components/Shared/CTAWhatsApp"
import { PlanetHealthSection } from "@/components/Sections/planet-health/planetHealth"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-2">
        <Navbar />
        <main>
          <Hero />
          <ChangingWorldSection />
          <VisualStory />
          <Solutions />
          <Testimonials />
          <Impact />
          <Achievements />
          <PlanetHealthSection />
          <ContactCard />
        </main>
        <Footer />
        <CTAWhatsApp />
      </div>
    </div>
  )
}
