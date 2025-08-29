import { Card, CardContent } from "@/components/ui/card"
import { contentConfig } from "@/config/content"

export function TeamGrid() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold font-serif text-center mb-12">Meet Our Team</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {contentConfig.team.map((member, index) => (
          <Card key={index} className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-6 space-y-4">
              <div className="relative mx-auto w-40 h-40 rounded-full overflow-hidden bg-muted">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold font-serif text-foreground">{member.name}</h3>
                <p className="text-green-600 font-medium">{member.role}</p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
