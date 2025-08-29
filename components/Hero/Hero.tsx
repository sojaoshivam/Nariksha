import { Carousel } from "./Carousel"
import { contentConfig } from "@/config/content"

export function Hero() {
  return (
    <section className="relative">
      <Carousel slides={contentConfig.hero.slides} autoplay={true} autoplayDelay={5000} />
    </section>
  )
}
