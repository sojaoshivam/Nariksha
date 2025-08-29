import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Heart,Globe, Shield, Zap, Users } from "lucide-react"


const healthBenefits = [
  {
    icon: Leaf,
    title: "Chemical-Free Protection",
    description: "No harmful chemicals that pollute water bodies and soil",
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    icon: Heart,
    title: "Body-Safe Materials",
    description: "Natural materials that are gentle on your body and the environment",
    color: "text-pink-600",
    bgColor: "bg-pink-100",
  },
  {
    icon: Globe,
    title: "Biodegradable Solution",
    description: "Completely biodegradable, returning nutrients to the earth",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    icon: Shield,
    title: "Zero Waste Impact",
    description: "Eliminates plastic waste from traditional sanitary products",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    icon: Zap,
    title: "Carbon Footprint Reduction",
    description: "Significantly reduces carbon emissions from production to disposal",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
  {
    icon: Users,
    title: "Community Health",
    description: "Improves health outcomes for entire communities",
    color: "text-emerald-600",
    bgColor: "bg-emerald-100",
  },
]

export function PlanetHealthSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50">
      <div className="container px-4">
        {/* Section Header with Tagline */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="font-sans text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Your Health, Our Planet's Future
          </h2>
          <p className="text-xl md:text-2xl font-semibold text-green-700 mb-4">
            "Nurturing Your Well-being While Preserving Earth's Vitality"
          </p>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Every choice you make for your health can also be a choice for the planet. 
            Our sustainable sanitary solutions protect both your body and the environment, 
            creating a healthier future for generations to come.
          </p>
        </div>
        

        {/* Video Section */}
        

        {/* Health Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {healthBenefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center space-y-4">
                  <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${benefit.bgColor}`}>
                    <Icon className={`h-8 w-8 ${benefit.color}`} />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
          <h3 className="font-sans text-2xl md:text-3xl font-bold text-foreground mb-4">
            Join the Movement for Planetary Health
          </h3>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Every sustainable choice you make creates a ripple effect. 
            Together, we can build a future where personal health and planetary health go hand in hand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full transition-colors">
              Learn More About Our Impact
            </button>
            <button className="px-8 py-3 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white font-semibold rounded-full transition-colors">
              Start Your Sustainable Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PlanetHealthSection;