import { Card, CardContent } from "@/components/ui/card"
import { contentConfig } from "@/config/content"

export default function FoundersNote() {
  const { foundersNote, aboutSection } = contentConfig

  return (
    <section className="space-y-16">
      {/* Founder's Note */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-1">
          <img
            src={foundersNote.image}
            alt={`${foundersNote.founderName}, ${foundersNote.role}`}
            className="w-full h-auto rounded-lg shadow-sm"
          />
        </div>
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-3xl font-bold font-serif">{foundersNote.title}</h2>
          <p className="text-muted-foreground leading-relaxed">{foundersNote.message}</p>
          <p className="font-semibold text-foreground">
            — {foundersNote.founderName}, <span className="text-muted-foreground">{foundersNote.role}</span>
          </p>
        </div>
      </div>

      {/* About & Goals */}
      <div className="space-y-8">
        <div className="space-y-3">
          <h3 className="text-2xl font-bold font-serif">{aboutSection.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{aboutSection.description}</p>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-4">{aboutSection.goalsTitle}</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutSection.goals.map((goal, index) => (
              <Card key={index} className="border-2 hover:border-green-200 transition-colors">
                <CardContent className="p-6 space-y-2">
                  <h5 className="text-lg font-semibold">{goal.title}</h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">{goal.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
