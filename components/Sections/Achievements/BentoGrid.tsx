import { AchievementCard } from "./AchievementCard"

interface Achievement {
  title: string
  caption: string
  image: string
  link?: string
}

interface BentoGridProps {
  achievements: Achievement[]
}

export function BentoGrid({ achievements }: BentoGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {achievements.map((achievement, index) => {
        // Create varied grid layouts for visual interest
        let className = ""
        if (index === 0) {
          className = "md:col-span-2" // First item spans 2 columns on medium screens
        } else if (index === 3) {
          className = "lg:col-span-2" // Fourth item spans 2 columns on large screens
        }

        return <AchievementCard key={index} {...achievement} className={className} />
      })}
    </div>
  )
}
