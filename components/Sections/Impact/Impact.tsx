import { SectionHeader } from "@/components/Shared/SectionHeader"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Building2, Leaf, Heart, Award, Globe } from "lucide-react"
import Link from "next/link"

const impactStats = [
  {
    icon: Users,
    value: "25,000+",
    label: "Women Impacted",
    description: "Across rural and urban India",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    icon: Building2,
    value: "15+",
    label: "NGO Partners",
    description: "Working together for change",
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    icon: Leaf,
    value: "180T",
    label: "CO₂ Offset Annually",
    description: "Through waste recycling",
    color: "text-emerald-600",
    bgColor: "bg-emerald-100",
  },
  {
    icon: Heart,
    value: "50+",
    label: "Rural Women Employed",
    description: "Sustainable livelihoods created",
    color: "text-pink-600",
    bgColor: "bg-pink-100",
  },
  {
    icon: Award,
    value: "5",
    label: "Awards Received",
    description: "For innovation and impact",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    icon: Globe,
    value: "12",
    label: "States Reached",
    description: "Expanding across India",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
]

const partnerLogos = [
  { name: "BITS", logo: "/bits.png.gif" },
  { name: "Ashoka Foundation", logo: "/DST.png" },
  { name: "Bill & Melinda Gates Foundation", logo: "/Istart.png" },
  { name: "Tata Trust", logo: "/miet.png" },
  { name: "Acumen Academy", logo: "/Niam.png" },
  { name: "Acumen Academy", logo: "/jecrc.webp" },
]

export function Impact() {
  return (
    <section id="impact" className="py-20 bg-muted">
      <div className="container px-4">
        {/* Section Header */}
      <SectionHeader
          title=" Our Measurable Impact"
          subtitle=" Numbers that tell the story of transformation—from environmental protection to women's empowerment, our
            impact continues to grow every day."
          className="mb-12"
        />
        

        {/* Impact Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {impactStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center space-y-4">
                  <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${stat.bgColor}`}>
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                  <div className={`font-sans text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="font-semibold text-foreground">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Partner Organizations */}
        <div className="bg-background rounded-lg p-8 shadow-sm">
          <h3 className="font-sans text-2xl md:text-3xl font-semiboldbold text-center text-foreground mb-8">
            Trusted by Leading Organizations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {partnerLogos.map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all"
              >
                <img
                  src={partner.logo || "/placeholder.svg"}
                  alt={`${partner.name} logo`}
                  className="max-h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h3 className="font-sans text-2xl font-bold text-foreground mb-4">Want to Partner With Us?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join our mission to create sustainable menstrual hygiene solutions while empowering rural communities and
            protecting the environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
            
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-md font-medium transition-colors">
             <Link href="#contact"> Join us !</Link> 
            </button>
           
          </div>
        </div>
      </div>
    </section>
  )
}
