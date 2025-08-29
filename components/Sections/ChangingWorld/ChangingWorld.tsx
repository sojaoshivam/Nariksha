import { Leaf, Heart, Users, Globe } from "lucide-react"

const impacts = [
  {
    icon: Leaf,
    title: "Environmental Impact",
    description:
      "Converting 21 tonnes of rice straw waste monthly, preventing harmful stubble burning and reducing CO₂ emissions significantly.",
  },
  {
    icon: Heart,
    title: "Women's Health",
    description:
      "Providing chemical-free, skin-safe sanitary pads that promote better menstrual hygiene and overall women's wellness.",
  },
  {
    icon: Users,
    title: "Rural Empowerment",
    description:
      "Creating sustainable employment opportunities for rural women, fostering economic independence and community development.",
  },
  {
    icon: Globe,
    title: "Global Sustainability",
    description:
      "Contributing to UN Sustainable Development Goals through innovative waste management and women's empowerment initiatives.",
  },
]

export function ChangingWorldSection() {
  return (
    <section className="py-20 bg-muted">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sans text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How We're Changing the World
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Nariksha Pads is more than a product—it's a movement. We're addressing multiple global challenges
            simultaneously through innovative thinking and sustainable practices that benefit women, farmers, and our
            planet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impacts.map((impact, index) => {
            const Icon = impact.icon
            return (
              <div key={index} className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <Icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-sans text-xl font-semibold text-foreground">{impact.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{impact.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-2">
              <div className="font-sans text-3xl md:text-4xl font-bold text-primary">Tonnes</div>
              <div className="text-sm text-muted-foreground">CO₂ Emissions Prevented Monthly</div>
            </div>
            {/* <div className="space-y-2">
              <div className="font-sans text-3xl md:text-4xl font-bold text-primary">₹8</div>
              <div className="text-sm text-muted-foreground">Cost Per Pad</div>
            </div> */}
            <div className="space-y-2">
              <div className="font-sans text-3xl md:text-4xl font-bold text-primary">3M</div>
              <div className="text-sm text-muted-foreground">Months to Decompose</div>
            </div>
            <div className="space-y-2">
              <div className="font-sans text-3xl md:text-4xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Organic & Chemical-Free</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
