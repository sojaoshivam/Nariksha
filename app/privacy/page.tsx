import { Footer } from "@/components/Footer/Footer"
import { Navbar } from "@/components/Nav/Navbar"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <Navbar />
        <main className="py-12 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-extrabold mb-8 text-center flex flex-col items-center">
            <img src="/logo.png" alt="Nariksha Pads Logo" className="h-20 w-20 mb-4" />
            <span>Privacy Policy</span>
            
          </h1>
          <div className="prose max-w-2xl text-left bg-white/60 rounded-xl p-8 shadow-lg">
            <p className="mb-6 text-lg">At <span className="font-bold">Nariksha Pads</span>, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.</p>
            <h2 className="font-bold text-2xl mt-8 mb-2">1. Information We Collect</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2"><span className="font-semibold">Personal Information:</span> Name, email address, phone number, and other contact details you provide.</li>
              <li className="mb-2"><span className="font-semibold">Usage Data:</span> Information about how you use our website.</li>
            </ul>
            <h2 className="font-bold text-2xl mt-8 mb-2">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2">To provide, operate, and maintain our website.</li>
              <li className="mb-2">To improve, personalize, and expand our website.</li>
              <li className="mb-2">To communicate with you, including for customer service and updates.</li>
              <li className="mb-2">To comply with legal obligations.</li>
            </ul>
            <h2 className="font-bold text-2xl mt-8 mb-2">3. Disclosure of Your Information</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2">We do not sell or share your personal information with third parties except as required by law or to protect our rights.</li>
            </ul>
            <h2 className="font-bold text-2xl mt-8 mb-2">4. Security</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2">We use reasonable administrative, technical, and physical safeguards to protect your information.</li>
            </ul>
            <h2 className="font-bold text-2xl mt-8 mb-2">5. Changes to This Policy</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2">We may update this Privacy Policy from time to time. Changes will be posted on this page.</li>
            </ul>
            <h2 className="font-bold text-2xl mt-8 mb-2">6. Contact Us</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2">If you have any questions about this Privacy Policy, please contact us at the details provided on our website.</li>
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
