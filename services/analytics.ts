export interface AnalyticsEvent {
  event: string
  properties?: Record<string, any>
}

export function track(event: string, properties?: Record<string, any>): void {
  if (process.env.NODE_ENV === "development") {
    console.warn(`[Analytics] ${event}`, properties)
    return
  }

  // Add actual analytics implementation here
  // This could be Google Analytics, Plausible, Mixpanel, etc.

  try {
    // Example for Google Analytics 4
    if (typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("event", event, properties)
    }

    // Example for Plausible
    if (typeof window !== "undefined" && (window as any).plausible) {
      ;(window as any).plausible(event, { props: properties })
    }
  } catch (error) {
    console.error("Analytics tracking error:", error)
  }
}

export function trackPageView(path: string): void {
  track("page_view", { path })
}

export function trackContactForm(action: "submit" | "success" | "error"): void {
  track("contact_form", { action })
}

export function trackWhatsAppClick(): void {
  track("whatsapp_click", { source: "floating_cta" })
}
