import Link from "next/link"
import { Leaf, Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Twitter } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { siteConfig } from "@/config/site"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t print:hidden">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full">
                <img src="/logo.png" alt="narikhsa logo" />
              </div>
              {/* <img src="nariksha-logo.png" alt="name logo"
                className="h-10 w-30"
              /> */}
              <span className="text-xl font-bold font-sans">{siteConfig.name}</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">{siteConfig.description}</p>
            <div className="flex space-x-4">
              <Link
                href={siteConfig.social.instagram}
                className="text-muted-foreground hover:text-foreground transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href={siteConfig.social.facebook}
                className="text-muted-foreground hover:text-foreground transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href={siteConfig.social.linkedin}
                className="text-muted-foreground hover:text-foreground transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              {/* <Link
                href={siteConfig.social.twitter}
                className="text-muted-foreground hover:text-foreground transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link> */}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <Link
                  href={`tel:${siteConfig.contact.phone}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {siteConfig.contact.phone}
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <Link
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {siteConfig.contact.email}
                </Link>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <address className="text-sm text-muted-foreground not-italic">
                  {siteConfig.contact.address.street}
                  <br />
                  {siteConfig.contact.address.city}, {siteConfig.contact.address.state}{" "}
                  {siteConfig.contact.address.pincode}
                  <br />
                  {siteConfig.contact.address.country}
                </address>
              </div>
            </div>
          </div>

          {/* Mission */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Our Mission</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Transforming agricultural waste into safe, affordable menstrual hygiene products while empowering rural
              women and protecting our environment.
            </p>
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">
                <span className="font-medium text-green-600">100% Organic</span> 
              </div>
              <div className="text-xs text-muted-foreground">
                <span className="font-medium text-green-600">Empowering Womens</span> 
              </div>
              <div className="text-xs text-muted-foreground">
                <span className="font-medium text-green-600">{"<3 months Biodegradable"}</span> 
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name} Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          
          </div>
        </div>
      </div>
    </footer>
  )
}
