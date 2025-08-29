import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

interface TestimonialCardProps {
  name: string
  role?: string
  quote?: string
  videoUrl?: string
  avatarUrl?: string
}

export function TestimonialCard({ name, role, quote, videoUrl, avatarUrl }: TestimonialCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="p-6 space-y-4">
        {/* Video or Avatar */}
        <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
          {videoUrl ? (
            <img
              src={videoUrl || "/placeholder.svg"}
              alt={`${name} testimonial`}
              className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-2xl font-bold text-green-600">{name.charAt(0)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Quote */}
        {quote && (
          <div className="space-y-3">
            <Quote className="h-5 w-5 text-green-600" />
            <blockquote className="text-muted-foreground italic leading-relaxed">"{quote}"</blockquote>
          </div>
        )}

        {/* Author */}
        <div className="pt-2 border-t">
          <div className="font-semibold text-foreground">{name}</div>
          {role && <div className="text-sm text-muted-foreground">{role}</div>}
        </div>
      </CardContent>
    </Card>
  )
}
