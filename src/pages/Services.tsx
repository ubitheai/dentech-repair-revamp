import { Link } from "react-router-dom"
import {
  Monitor,
  Wrench,
  Network,
  Shield,
  HardDrive,
  Smartphone,
  Cpu,
  Database,
  CheckCircle,
  Phone,
} from "lucide-react"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Card, CardContent } from "../components/ui/card"
import SEO from "../components/SEO"

const serviceCategories = [
  {
    icon: Monitor,
    title: "Computer Repair",
    subtitle: "Desktop & Laptop",
    color: "bg-blue-50 text-blue-600",
    items: [
      "Hardware diagnostics & troubleshooting",
      "Component replacement (RAM, SSD, PSU, etc.)",
      "Operating system repair & reinstallation",
      "Performance optimization & upgrades",
      "Overheating & fan repair",
      "Custom PC builds",
    ],
  },
  {
    icon: Wrench,
    title: "Laptop Repair",
    subtitle: "All Major Brands",
    color: "bg-purple-50 text-purple-600",
    items: [
      "Screen & display replacement",
      "Keyboard & trackpad repair",
      "Battery replacement & diagnostics",
      "Charging port repair",
      "Motherboard repair",
      "Water damage assessment",
    ],
  },
  {
    icon: Network,
    title: "Network Setup",
    subtitle: "Home & Office",
    color: "bg-green-50 text-green-600",
    items: [
      "WiFi network setup & optimization",
      "Router & modem configuration",
      "Wired network installation",
      "Network security & firewall setup",
      "VPN configuration",
      "Mesh network deployment",
    ],
  },
  {
    icon: Shield,
    title: "Virus & Malware Removal",
    subtitle: "Security Solutions",
    color: "bg-red-50 text-red-600",
    items: [
      "Virus, spyware & malware removal",
      "Ransomware recovery",
      "Security audits & vulnerability scans",
      "Antivirus installation & configuration",
      "Browser hijacker removal",
      "Ongoing protection plans",
    ],
  },
  {
    icon: HardDrive,
    title: "Data Recovery",
    subtitle: "From Any Device",
    color: "bg-amber-50 text-amber-600",
    items: [
      "Hard drive data recovery",
      "SSD data retrieval",
      "Deleted file recovery",
      "Formatted drive recovery",
      "External drive & USB recovery",
      "Backup setup & consultation",
    ],
  },
  {
    icon: Smartphone,
    title: "IT Support",
    subtitle: "Business & Home",
    color: "bg-indigo-50 text-indigo-600",
    items: [
      "On-site & remote support",
      "Software installation & troubleshooting",
      "Email & productivity setup",
      "Printer & peripheral setup",
      "Cloud services configuration",
      "Technology consulting",
    ],
  },
  {
    icon: Cpu,
    title: "Hardware Upgrades",
    subtitle: "Performance Boost",
    color: "bg-teal-50 text-teal-600",
    items: [
      "SSD upgrades for faster boot times",
      "RAM upgrades for multitasking",
      "Graphics card installation",
      "CPU & motherboard upgrades",
      "External storage solutions",
      "Monitor & peripheral upgrades",
    ],
  },
  {
    icon: Database,
    title: "Backup Solutions",
    subtitle: "Protect Your Data",
    color: "bg-cyan-50 text-cyan-600",
    items: [
      "Cloud backup setup (Google Drive, Dropbox, etc.)",
      "Local backup (external drives, NAS)",
      "Hybrid backup strategies",
      "Automated backup scheduling",
      "Disaster recovery planning",
      "Data migration services",
    ],
  },
]

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description="Comprehensive computer repair, IT support, network setup, and data recovery services in Denver. Call 303-549-8538."
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-mountain-gradient overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQ0MCIgaGVpZ2h0PSI0MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMjAwbDIwMC01MCAyMDAtODAgMjAwIDYwIDIwMC0xMjAgMjAwIDkwIDIwMC00MHYyOTBIMHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] bg-cover bg-center opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30 backdrop-blur-sm">
            Our Services
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            IT Services Tailored for{" "}
            <span className="text-warm-400">Denver</span>
          </h1>
          <p className="text-lg lg:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            From quick fixes to full network overhauls, every service comes with
            honest pricing, expert workmanship, and a satisfaction guarantee.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-warm-500 hover:bg-warm-600 text-brand-900 font-bold text-base px-8"
            >
              <a href="tel:303-549-8538">
                <Phone className="mr-2 h-5 w-5" />
                Call (303) 549-8538
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* All Services */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {serviceCategories.map((category) => (
              <Card
                key={category.title}
                className="border-0 shadow-sm hover:shadow-lg transition-all group"
              >
                <CardContent className="p-6 lg:p-8">
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${category.color}`}
                    >
                      <category.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {category.subtitle}
                      </p>
                      <h3 className="text-xl font-bold text-brand-900">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-brand-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 light-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
              How It Works
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">
              Simple Process, Real Results
            </h2>
            <p className="text-gray-600 text-lg">
              We make getting your tech fixed straightforward and stress-free.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                step: "01",
                title: "Reach Out",
                description: "Give us a call or fill out our contact form. Tell us what's going on and we'll advise on the best next steps.",
              },
              {
                step: "02",
                title: "Diagnose & Quote",
                description: "We'll diagnose the issue (often remotely or on-site) and provide a clear, upfront quote with no hidden fees.",
              },
              {
                step: "03",
                title: "Repair & Relax",
                description: "Once approved, we get to work. We'll have you back up and running as fast as possible — guaranteed.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-brand-600">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-mountain-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQ0MCIgaGVpZ2h0PSIzMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMjAwbDIwMC01MCAyMDAtODAgMjAwIDYwIDIwMC0xMjAgMjAwIDkwIDIwMC00MHYyMDBIMHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] bg-cover bg-center opacity-30" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Not Sure What You Need?
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
            That's what we're here for. Call us and describe the problem — we'll
            figure out the best solution together.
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
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent border-white/40 text-white hover:bg-white/15 text-base px-10"
            >
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
