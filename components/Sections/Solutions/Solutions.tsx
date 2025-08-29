import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SectionHeader } from "@/components/Shared/SectionHeader"
import { Stat } from "@/components/Shared/Stat"
import { contentConfig } from "@/config/content"

export function Solutions() {
  const { title, subtitle, steps, impact } = contentConfig.solutions

  return (
    <section id="solutions" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeader title={title} subtitle={subtitle} className="mb-12" />

        {/* Solution Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          {steps.map((step, index) => (
            <Card key={index} className="relative overflow-hidden border-2 hover:border-green-200 transition-colors">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <Badge
                    variant="secondary"
                    className="text-lg font-bold w-10 h-10 rounded-full flex items-center justify-center bg-green-100 text-green-700"
                  >
                    {step.step}
                  </Badge>
                </div>
                <h3 className="text-lg font-semibold font-serif text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Impact Metrics */}
        <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
          <CardContent className="p-8">
            <h3 className="text-4xl font-bold font-sans text-center mb-8 text-green-800 dark:text-green-200">
              Our Impact
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Stat value={impact.co2Reduced} label="CO₂ Reduced" valueClassName="text-white" />
              <Stat value={impact.wasteReused} label="Waste Reused" valueClassName="text-white" />
              <Stat value={impact.livesImpacted} label="Lives Impacted" valueClassName="text-white" />
              <Stat value={impact.Women} label="Womens Empowered" valueClassName="text-white" />
            </div>
          </CardContent>
        </Card>

      </div>
    </section>
  )
}
