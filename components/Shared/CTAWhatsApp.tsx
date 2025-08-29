"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { trackWhatsAppClick } from "@/services/analytics"

export function CTAWhatsApp() {
  const handleClick = () => {
    trackWhatsAppClick()
  }

  return (
    <div className="fixed bottom-15 right-10 z-50 print:hidden">
      <Button
        asChild
        size="lg"
        className="h-18 w-18 rounded-full bg-[#ffeef3] border-4 border-[#84bb2c] hover:bg-[#84bb2c] text-white shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 animate-bounce hover:animate-none scale-110"
        onClick={handleClick}
      >
        <a href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          {/* WhatsApp SVG icon for better recognition */}
          <img src="/whatsapp.ico" 
          className=" w-10" 
          alt="" />
        </a>

      </Button>
    </div>
  )
}
