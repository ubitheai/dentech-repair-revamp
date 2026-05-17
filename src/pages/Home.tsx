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
} from "lucide-react"
import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import SEO from "../components/SEO"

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

export default function Home() {
  return (
    <>
      <SEO />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-mountain-gradient" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQ0MCIgaGVpZ2h0PSI4MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgNjAwbDIwMC01MCAyMDAtMTUwIDIwMCAxMDAgMjAwLTIwMCAyMDAgMTUwIDIwMC0xMDAgMjAwIDUwIDIwMC0yMDB2MjUwSDB6IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDYpIi8+PHBhdGggZD0iTTAgNzAwbDIwMC0zMCAyMDAtMTAwIDIwMCA4MCAyMDAtMTUwIDIwMCAxMDAgMjAwLTUwIDIwMCA2MHY5MEgweiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvc3ZnPg==')] bg-cover bg-center opacity-50" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 lg:pt-32 lg:pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30 backdrop-blur-sm">
                Denver's Trusted IT Service
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                Professional IT &{" "}
                <span className="text-warm-400">Computer Repair</span>{" "}
                in Denver
              </h1>
              <p className="text-lg lg:text-xl text-white/80 mb-8 max-w-xl leading-relaxed">
                Expert computer repair, network setup, and IT support services
                for homes and businesses throughout the Denver metro area.
                Fast, reliable, and affordable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-warm-500 hover:bg-warm-600 text-brand-900 font-bold text-base px-8"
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
            </div>

            {/* Hero Visual */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <Monitor className="h-24 w-24 text-white/60 mx-auto mb-4" />
                    <p className="text-white/60 text-sm font-medium">Denver, CO</p>
                    <p className="text-white/40 text-xs mt-1">Fast • Reliable • Affordable</p>
                  </div>
                </div>
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-warm-500/30 rounded-full blur-xl animate-pulse" />
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-brand-400/20 rounded-full blur-xl animate-pulse delay-1000" />
              </div>
            </div>
          </div>
        </div>
      </section>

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

      {/* Services Overview */}
      <section className="py-16 lg:py-20 light-section scroll-mt-24" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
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

      {/* About Preview */}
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
              <div className="bg-mountain-gradient rounded-2xl p-8 lg:p-10 text-white">
                <h3 className="text-2xl font-bold mb-4">Why Choose DenTech?</h3>
                <ul className="space-y-4">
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
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-brand-200 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-mountain-gradient relative overflow-hidden">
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
              className="bg-warm-500 hover:bg-warm-600 text-brand-900 font-bold text-base px-10"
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
