"use client"

import { useCallback } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/Shared/SectionHeader"
import { TestimonialCard } from "./TestimonialCard"
import { contentConfig } from "@/config/content"

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 640px)": { slidesToScroll: 2, dragFree: true },
      "(min-width: 1024px)": { slidesToScroll: 3, dragFree: true },
      "(min-width: 1280px)": { slidesToScroll: 4, dragFree: true },
    },
    dragFree: true,
    loop: true,
  })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="What Our Users Say"
          subtitle="Real stories from women who've made the switch to Nariksha Pads"
          className="mb-12"
        />

        {/* Video Carousel */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {contentConfig.testimonials && contentConfig.testimonials.length > 0 ? (
                contentConfig.testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%] flex items-center justify-center"
                  >
                    {testimonial.videoUrl ? (
                      <video
                        src={testimonial.videoUrl}
                        controls
                        className="rounded-xl shadow-lg aspect-[9/16] w-full max-w-xs bg-black"
                        preload="metadata"
                      />
                    ) : (
                      <TestimonialCard {...testimonial} />
                    )}
                  </div>
                ))
              ) : (
                <div className="flex-[0_0_100%] flex items-center justify-center">
                  <span className="text-muted-foreground">No testimonials available yet.</span>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            <Button variant="outline" size="icon" onClick={scrollPrev} aria-label="Previous testimonials">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={scrollNext} aria-label="Next testimonials">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
