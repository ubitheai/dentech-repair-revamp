import { Link } from "react-router-dom"
import {
  Monitor,
  Wrench,
  Network,
  Shield,
  HardDrive,
  Smartphone,
  CheckCircle,
  ArrowRight,
  Star,
  Clock,
  Award,
  Phone,
  Zap,
  Sparkles,
} from "lucide-react"
import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import SEO from "../components/SEO"
import TrustBadges from "../components/sections/TrustBadges"
import Testimonials from "../components/sections/Testimonials"
import RepairGallery from "../components/sections/RepairGallery"
import ServiceArea from "../components/sections/ServiceArea"

const services = [
  {
    icon: Monitor,
    title: "Computer Repair",
    description: "Desktop & laptop repair, diagnostics, hardware replacement, and upgrades.",
  },
  {
    icon: Wrench,
    title: "Laptop Repair",
    description: "Screen replacement, keyboard repair, battery service, and comprehensive laptop diagnostics.",
  },
  {
    icon: Network,
    title: "Network Setup",
    description: "Home & office network configuration, WiFi optimization, and wired networking solutions.",
  },
  {
    icon: Shield,
    title: "Virus Removal",
    description: "Malware removal, security audits, and protection setup to keep your devices safe.",
  },
  {
    icon: HardDrive,
    title: "Data Recovery",
    description: "Hard drive recovery, SSD data retrieval, and backup solutions for peace of mind.",
  },
  {
    icon: Smartphone,
    title: "IT Support",
    description: "Ongoing IT support, remote assistance, and technology consulting for businesses.",
  },
]

const stats = [
  { icon: Star, value: "200+", label: "Happy Clients" },
  { icon: Clock, value: "5+", label: "Years Experience" },
  { icon: Award, value: "98%", label: "Satisfaction Rate" },
  { icon: CheckCircle, value: "500+", label: "Repairs Completed" },
]

const urgentServices = [
  "Cracked screen? Same-day repair available.",
  "Laptop won't turn on? We diagnose in 30 min.",
  "Virus slowing you down? Cleaned in under 2 hours.",
  "WiFi dead zone? On-site fix, usually same week.",
]

const pricing = [
  { service: "Diagnostic Fee", price: "Free", note: "with any repair" },
  { service: "Screen Replacement", price: "$99+", note: "most laptops" },
  { service: "Virus Removal", price: "$79", note: "includes protection setup" },
  { service: "Data Recovery", price: "$149+", note: "varies by complexity" },
  { service: "Full Network Setup", price: "$199+", note: "includes router config" },
]

export default function Home() {
  return (
    <>
      <SEO />

      {/* ============================================ */}
      {/* HERO — now with real image and more energy   */}
      {/* ============================================ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1530543787849-64ea739b9cc5?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/85 to-brand-800/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-transparent" />
        </div>

        {/* Animated ambient shapes */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-warm-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-brand-400/10 rounded-full blur-3xl animate-pulse delay-700" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 lg:pt-32 lg:pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 mr-1 inline" />
                Denver's Trusted IT Service
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
                Professional IT &{" "}
                <span className="text-warm-400">Computer Repair</span>{" "}
                in Denver
              </h1>
              <p className="text-lg lg:text-xl text-white/80 mb-6 max-w-xl leading-relaxed">
                Expert computer repair, network setup, and IT support services
                for homes and businesses throughout the Denver metro area.
                <span className="block mt-2 text-warm-400 font-semibold">
                  Fast. Reliable. Affordable.
                </span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-warm-500 hover:bg-warm-600 text-brand-900 font-bold text-base px-8 shadow-lg shadow-warm-500/25 hover:shadow-warm-500/40 transition-all"
                >
                  <Link to="/contact">
                    Get a Free Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white/40 text-white hover:bg-white/15 text-base px-8"
                >
                  <a href="tel:303-549-8538">
                    <Phone className="mr-2 h-5 w-5" />
                    (303) 549-8538
                  </a>
                </Button>
              </div>

              {/* Urgent service chips */}
              <div className="mt-8 flex flex-wrap gap-2">
                {urgentServices.slice(0, 2).map((text) => (
                  <span
                    key={text}
                    className="inline-flex items-center gap-1 text-xs text-white/60 bg-white/5 rounded-full px-3 py-1 backdrop-blur-sm"
                  >
                    <Zap className="h-3 w-3 text-warm-400" />
                    {text}
                  </span>
                ))}
              </div>
            </div>

            {/* Hero Visual — replaced abstract circle with device photo */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&q=80"
                  alt="Professional computer repair workbench"
                  className="w-96 h-96 object-cover rounded-2xl shadow-2xl shadow-brand-900/50"
                />
                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 bg-warm-500 text-brand-900 font-bold text-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-1">
                  <Star className="h-4 w-4 fill-current" />
                  4.9 Stars
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-4 -left-4 w-full h-full border-2 border-white/10 rounded-2xl -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Row */}
      <TrustBadges />

      {/* Stats Section */}
      <section className="py-10 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="h-8 w-8 text-brand-500 mx-auto mb-2" />
                <p className="text-3xl font-bold text-brand-800">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SERVICES — added pricing table               */}
      {/* ============================================ */}
      <section className="py-16 lg:py-20 light-section scroll-mt-24" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
              Our Services
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">
              Comprehensive IT & Repair Services
            </h2>
            <p className="text-gray-600 text-lg">
              From virus removal to full network setup, we handle all your
              technology needs with professional expertise.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <Card
                key={service.title}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white hover:-translate-y-1"
              >
                <CardContent className="p-6 lg:p-8">
                  <div className="w-14 h-14 rounded-xl bg-brand-50 flex items-center justify-center mb-5 group-hover:bg-brand-100 transition-colors">
                    <service.icon className="h-7 w-7 text-brand-600" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-brand-600 hover:bg-brand-700 text-base px-8">
              <Link to="/services">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* PRICING — NEW                               */}
      {/* ============================================ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
              Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">
              Transparent Pricing, No Surprises
            </h2>
            <p className="text-gray-600 text-lg">
              We believe in honest, upfront pricing. Here's what common repairs typically run.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="divide-y divide-gray-100">
              {pricing.map((item) => (
                <div
                  key={item.service}
                  className="flex items-center justify-between py-4 px-4 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <span className="text-gray-700 font-medium">{item.service}</span>
                  <div className="text-right">
                    <span className="text-brand-700 font-bold text-lg">{item.price}</span>
                    <span className="text-gray-400 text-sm ml-2">{item.note}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-500 text-sm mt-6">
              Prices are estimates. Final quote provided after free diagnostic.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* GALLERY — NEW                               */}
      {/* ============================================ */}
      <RepairGallery />

      {/* ============================================ */}
      {/* REVIEWS — NEW                               */}
      {/* ============================================ */}
      <Testimonials />

      {/* ============================================ */}
      {/* ABOUT PREVIEW (enhanced)                    */}
      {/* ============================================ */}
      <section className="py-16 lg:py-20 bg-white scroll-mt-24" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
                About Us
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-6">
                Denver's Go-To Computer Repair Experts
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At DenTech Repair, we're passionate about technology and dedicated
                to providing top-quality computer repair and IT services to the
                Denver community. With years of experience across all major brands
                and operating systems, our technicians have seen it all.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you need a quick virus removal, a complex data recovery,
                or a full office network setup, we bring professional expertise,
                honest pricing, and a commitment to getting you back up and running fast.
              </p>
              <Button asChild className="bg-brand-600 hover:bg-brand-700">
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="bg-mountain-gradient rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=700&q=80"
                  alt="DenTech Repair workshop"
                  className="w-full h-80 object-cover opacity-90"
                />
                <div className="p-8 text-white relative">
                  <h3 className="text-2xl font-bold mb-4">Why Choose DenTech?</h3>
                  <ul className="space-y-3">
                    {[
                      "Experienced & certified technicians",
                      "Fast turnaround times",
                      "Transparent, upfront pricing",
                      "Serving Denver metro area",
                      "All major brands & systems supported",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-warm-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-brand-200 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <ServiceArea />

      {/* ============================================ */}
      {/* CTA                                          */}
      {/* ============================================ */}
      <section className="py-16 lg:py-20 bg-mountain-gradient relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQ0MCIgaGVpZ2h0PSI0MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMzAwbDIwMC01MCAyMDAtMTAwIDIwMCA4MCAyMDAtMTUwIDIwMCAxMDAgMjAwLTUwIDIwMCA2MHY5MEgweiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] bg-cover bg-center opacity-30" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Get Your Tech Working Again?
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
            Give us a call or send us a message. We'll diagnose the issue and get
            you a free quote — usually within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-warm-500 hover:bg-warm-600 text-brand-900 font-bold text-base px-10 shadow-lg shadow-warm-500/25"
            >
              <a href="tel:303-549-8538">
                <Phone className="mr-2 h-5 w-5" />
                Call (303) 549-8538
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent border-white/40 text-white hover:bg-white/15 text-base px-10"
            >
              <Link to="/contact">Send a Message</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
