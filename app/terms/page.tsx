import { Footer } from "@/components/Footer/Footer"
import { Navbar } from "@/components/Nav/Navbar"

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <Navbar />
        <main className="py-12 flex flex-col items-center justify-center">
          <h1 className="text-4xl font-extrabold mb-8 text-center flex flex-col items-center">
               <img src="/logo.png" alt="Nariksha Pads Logo" className="h-20 w-20 mb-4" />
            <span>Terms and Conditions</span>
         
          </h1>
          <div className="prose max-w-2xl text-left bg-white/60 rounded-xl p-8 shadow-lg">
            <p className="mb-6 text-lg">Welcome to <span className="font-bold">Nariksha Pads</span>. By accessing or using our website, you agree to comply with and be bound by the following terms and conditions.</p>
            <h2 className="font-bold text-2xl mt-8 mb-2">1. Use of Website</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2"><span className="font-semibold">Lawful Use:</span> You must use this website in accordance with all applicable laws and regulations.</li>
              <li className="mb-2"><span className="font-semibold">Prohibited Activities:</span> You may not use our website for any unlawful or prohibited purpose.</li>
            </ul>
            <h2 className="font-bold text-2xl mt-8 mb-2">2. Intellectual Property</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2">All content on this website, including text, graphics, logos, and images, is the property of <span className="font-bold">Nariksha Pads</span> and protected by copyright laws.</li>
            </ul>
            <h2 className="font-bold text-2xl mt-8 mb-2">3. Limitation of Liability</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2">Nariksha Pads is not liable for any damages arising from the use or inability to use this website.</li>
            </ul>
            <h2 className="font-bold text-2xl mt-8 mb-2">4. Changes to Terms</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2">We reserve the right to update these Terms and Conditions at any time. Changes will be posted on this page.</li>
            </ul>
            <h2 className="font-bold text-2xl mt-8 mb-2">5. Governing Law</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2">These Terms and Conditions are governed by the laws of India.</li>
            </ul>
            <h2 className="font-bold text-2xl mt-8 mb-2">6. Contact Us</h2>
            <ul className="list-disc pl-6 mb-6">
              <li className="mb-2">If you have any questions about these Terms and Conditions, please contact us at the details provided on our website.</li>
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
