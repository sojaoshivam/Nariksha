import { Card, CardContent } from "@/components/ui/card"
import { Stat } from "@/components/Shared/Stat"
import { contentConfig } from "@/config/content"

export function VisualStory() {
  const { title, content, image, stats } = contentConfig.visualStory

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-6">{title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{content}</p>
            </div>

         
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <Stat key={index} value={stat.value} label={stat.label} className="text-left" />
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <Card className="overflow-hidden border-0 shadow-xl">
              <CardContent className="p-0">
                <img
                  src="/the-problem-solution.jpg"
                  alt="mehgna helping womens"
                  className="w-full h-[350] object-cover rounded-2xl"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
