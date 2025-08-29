export interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

export interface FormSubmissionResult {
  success: boolean
  message: string
  error?: string
}

export async function submitContactForm(data: ContactFormData): Promise<FormSubmissionResult> {
  try {
    // Send email using Resend API
    const RESEND_API_KEY = process.env.RESEND_API_KEY // Store your API key in environment variables
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "contact@narikshapads.com", // Change to your verified sender
        to: "your@email.com", // Change to your recipient email
        subject: `New Contact Form Submission from ${data.name}`,
        html: `<p><strong>Name:</strong> ${data.name}</p>
               <p><strong>Email:</strong> ${data.email}</p>
               <p><strong>Phone:</strong> ${data.phone}</p>
               <p><strong>Message:</strong> ${data.message}</p>`
      }),
    })

    if (!response.ok) {
      throw new Error("Email sending failed")
    }

    return {
      success: true,
      message: "Thank you for your message! We will get back to you soon.",
    }
  } catch (error) {
    console.error("Form submission error:", error)
    return {
      success: false,
      message: "Sorry, there was an error sending your message. Please try again.",
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}
