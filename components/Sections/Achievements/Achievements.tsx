import { SectionHeader } from "@/components/Shared/SectionHeader"
import { BentoGrid } from "./BentoGrid"
import { contentConfig } from "@/config/content"

export function Achievements() {
  return (
    <section id="achievements" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Recognition & Achievements"
          subtitle="Our journey has been recognized by media, organizations, and communities"
          className="mb-16"
        />

        <BentoGrid achievements={contentConfig.achievements} />
      </div>
    </section>
  )
}
