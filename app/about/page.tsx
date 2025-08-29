import { Navbar } from "@/components/Nav/Navbar"
import { Footer } from "@/components/Footer/Footer"
import { TeamGrid } from "@/components/About/TeamGrid"
import FoundersNote from "@/components/About/PartnerLogos"
import { CTAWhatsApp } from "@/components/Shared/CTAWhatsApp"
import { SectionHeader } from "@/components/Shared/SectionHeader"

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="About Nariksha Pads"
            subtitle="Empowering women, protecting the environment, supporting farmers"
            className="mb-16"
          />
          
          <FoundersNote />
          <TeamGrid />
        </div>
      </main>
      <Footer />
      <CTAWhatsApp />
    </div>
  )
}
