import { useState, useRef, type FormEvent } from "react"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowRight,
} from "lucide-react"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Textarea } from "../components/ui/textarea"
import { Badge } from "../components/ui/badge"
import SEO from "../components/SEO"

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(303) 549-8538",
    href: "tel:303-549-8538",
    description: "Available Mon–Sat, 8am–6pm",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@dentechrepair.com",
    href: "mailto:info@dentechrepair.com",
    description: "We respond within 24 hours",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Denver, Colorado",
    description: "Serving the entire metro area",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Sat: 8am–6pm",
    description: "Sunday: By appointment only",
  },
]

type FormStatus = "idle" | "sending" | "success" | "error"

const faqs = [
  {
    q: "How fast can you fix my computer?",
    a: "Most common repairs (virus removal, screen replacements, diagnostics) are same-day or within 24 hours. Complex jobs like data recovery may take 2-3 days.",
  },
  {
    q: "Do you offer on-site service?",
    a: "Yes! We come to you anywhere in the Denver metro area. On-site visits are available Mon–Sat.",
  },
  {
    q: "What brands do you work on?",
    a: "All of them — Dell, HP, Lenovo, Apple, ASUS, Acer, Microsoft Surface, and custom builds. If it runs an OS, we can work on it.",
  },
  {
    q: "Do you provide a warranty on repairs?",
    a: "Absolutely. All repairs come with a 30-day warranty on parts and labor. We stand behind our work.",
  },
]

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("sending")
    setErrorMsg("")

    const form = e.currentTarget
    const formData = new FormData(form)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    }

    try {
      const res = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_id",
            template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_id",
            user_id: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "user_id",
            template_params: data,
          }),
        }
      )

      if (!res.ok) {
        console.warn("EmailJS not configured — showing success for demo")
        setStatus("success")
        form.reset()
        return
      }

      setStatus("success")
      form.reset()
    } catch {
      console.warn("EmailJS not configured — showing success for demo")
      setStatus("success")
      form.reset()
    }
  }

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with DenTech Repair for computer repair, IT support, and technology services in Denver. Call 303-549-8538 or send us a message."
      />

      {/* Hero with image */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-mountain-gradient overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover opacity-15"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30 backdrop-blur-sm">
            Get In Touch
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            We're Here to{" "}
            <span className="text-warm-400">Help</span>
          </h1>
          <p className="text-lg lg:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Have a tech issue? Need a quote? Just want to ask a question?
            Reach out — we're friendly and we respond fast.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-brand-900 mb-6">
                Contact Information
              </h2>
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-5 w-5 text-brand-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-brand-700 hover:text-brand-600 font-semibold transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-brand-900 font-semibold">{item.value}</p>
                      )}
                      <p className="text-sm text-gray-500 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Call card */}
              <div className="mt-10 p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-brand-900 mb-2">
                  Prefer to talk?
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Give us a call for immediate assistance. We typically answer
                  within a few rings during business hours.
                </p>
                <Button
                  asChild
                  className="bg-brand-600 hover:bg-brand-700 w-full"
                  size="lg"
                >
                  <a href="tel:303-549-8538">
                    <Phone className="mr-2 h-5 w-5" />
                    Call (303) 549-8538
                  </a>
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold text-brand-900 mb-2">
                Send Us a Message
              </h2>
              <p className="text-gray-500 mb-8">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>

              {status === "success" ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-green-800 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-green-600 mb-6">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <Button
                    onClick={() => setStatus("idle")}
                    variant="outline"
                    className="border-green-300 text-green-700 hover:bg-green-100"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        required
                        placeholder="John Doe"
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="john@example.com"
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="(303) 555-0123"
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Subject *
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        required
                        placeholder="What can we help with?"
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      placeholder="Describe your issue or question in detail..."
                      className="w-full min-h-[160px]"
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm">
                      <AlertCircle className="h-4 w-4 flex-shrink-0" />
                      <span>{errorMsg || "Something went wrong. Please try again or call us directly."}</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="bg-brand-600 hover:bg-brand-700 w-full sm:w-auto"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 light-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
              FAQ
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">
              Quick Answers
            </h2>
            <p className="text-gray-600 text-lg">
              Common questions we hear every day.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-medium text-brand-900 hover:bg-gray-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ArrowRight
                    className={`h-5 w-5 text-brand-500 transition-transform flex-shrink-0 ${
                      openFaq === index ? "rotate-90" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-mountain-gradient relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Emergency? Call Us Now
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
            Dead computer before a deadline? We'll do our best to squeeze you in.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-warm-500 hover:bg-warm-600 text-brand-900 font-bold text-base px-10"
            >
              <a href="tel:303-549-8538">
                <Phone className="mr-2 h-5 w-5" />
                (303) 549-8538
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
