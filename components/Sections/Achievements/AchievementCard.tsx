import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"
import Link from "next/link"

interface AchievementCardProps {
  title: string
  caption: string
  image: string
  link?: string
  className?: string
}

export function AchievementCard({ title, caption, image, link, className }: AchievementCardProps) {
  const content = (
    <Card className={`group overflow-hidden hover:shadow-xl transition-all duration-300 ${className}`}>
      <CardContent className="p-0">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {link && (
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-white/90 rounded-full p-2">
                <ExternalLink className="h-4 w-4 text-gray-700" />
              </div>
            </div>
          )}
        </div>
        <div className="p-6 space-y-2">
          <h3 className="font-semibold font-serif text-foreground group-hover:text-green-600 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{caption}</p>
        </div>
      </CardContent>
    </Card>
  )

  if (link && link !== "#") {
    return (
      <Link href={link} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </Link>
    )
  }

  return content
}
