import { Link } from "react-router-dom"
import {
  Heart,
  Shield,
  Phone,
  Wrench,
  Clock,
} from "lucide-react"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import SEO from "../components/SEO"
import TrustBadges from "../components/sections/TrustBadges"

const values = [
  {
    icon: Shield,
    title: "Trust & Integrity",
    description: "We believe in honest diagnostics, transparent pricing, and doing right by our customers. No hidden fees, no unnecessary repairs.",
  },
  {
    icon: Wrench,
    title: "Expert Craftsmanship",
    description: "Our technicians stay current with the latest technology and certification standards to deliver quality repairs every time.",
  },
  {
    icon: Heart,
    title: "Community Focused",
    description: "As a Denver-based business, we're proud to serve our local community with reliable, accessible IT support.",
  },
  {
    icon: Clock,
    title: "Fast & Reliable",
    description: "We understand downtime is costly. Our streamlined processes ensure quick turnaround without sacrificing quality.",
  },
]

const team = [
  {
    name: "Alex Martinez",
    role: "Lead Technician",
    description: "15+ years of experience in computer repair and network engineering. A+ and Network+ certified.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  },
  {
    name: "Sarah Chen",
    role: "IT Support Specialist",
    description: "Expert in remote support, software troubleshooting, and business IT consulting.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
  },
  {
    name: "Mike Rodriguez",
    role: "Hardware Technician",
    description: "Specializes in laptop repairs, data recovery, and custom PC builds.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
  },
]

const timeline = [
  { year: "2019", event: "DenTech Repair founded in Denver, CO" },
  { year: "2020", event: "Expanded to full-time operation with dedicated workshop" },
  { year: "2021", event: "Hired first additional technician, opened to business clients" },
  { year: "2023", event: "200+ repairs completed, launched remote support" },
  { year: "2025", event: "500+ repairs, serving Denver metro area and beyond" },
]

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about DenTech Repair — Denver's trusted computer repair and IT support team. Experienced, reliable, and community-focused."
      />

      {/* Hero with image */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-mountain-gradient overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30 backdrop-blur-sm">
            About DenTech Repair
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Your Trusted Denver{" "}
            <span className="text-warm-400">IT Partner</span>
          </h1>
          <p className="text-lg lg:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            We're a team of experienced technicians dedicated to keeping Denver's
            homes and businesses running smoothly with reliable, affordable technology services.
          </p>
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Story */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  DenTech Repair was founded with a simple mission: provide honest,
                  expert computer repair and IT services to the Denver community.
                  We saw too many people overpaying for shoddy repairs or being sold
                  services they didn't need — and we knew we could do better.
                </p>
                <p>
                  What started as a one-person operation has grown into a team of
                  skilled technicians who share a passion for technology and a
                  commitment to exceptional service. We've helped hundreds of
                  Denver residents and businesses with everything from simple
                  virus removals to full office network overhauls.
                </p>
                <p>
                  Today, we continue to serve the Denver metro area with the same
                  values we started with: honesty, expertise, and a genuine desire
                  to help our community stay connected and productive.
                </p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-brand-600 hover:bg-brand-700">
                  <a href="tel:303-549-8538">
                    <Phone className="mr-2 h-5 w-5" />
                    Call (303) 549-8538
                  </a>
                </Button>
                <Button asChild variant="outline" className="border-brand-300 text-brand-700 hover:bg-brand-50">
                  <Link to="/services">Explore Our Services</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=700&q=80"
                alt="DenTech workshop"
                className="w-full rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-brand-200 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24 light-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
              Our Journey
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">
              From One Bench to Metro-Wide
            </h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-brand-200" />
            <div className="space-y-8">
              {timeline.map((item) => (
                <div key={item.year} className="relative pl-12">
                  <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-brand-100 border-4 border-brand-500 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-brand-600" />
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <span className="text-brand-600 font-bold text-sm">{item.year}</span>
                    <p className="text-gray-700 mt-1">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
              Our Values
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">
              What Drives Us
            </h2>
            <p className="text-gray-600 text-lg">
              These principles guide every repair, every recommendation, and every interaction.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-brand-600" />
                </div>
                <h3 className="text-xl font-bold text-brand-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team with real photos */}
      <section className="py-20 lg:py-28 light-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
              Our Team
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">
              Meet the Technicians
            </h2>
            <p className="text-gray-600 text-lg">
              Skilled professionals who care about your technology as much as you do.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-all group"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-brand-100 group-hover:ring-brand-200 transition-all">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-brand-900">{member.name}</h3>
                <p className="text-brand-600 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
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
            Have a Question? We're Here to Help
          </h2>
          <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
            Not sure what you need? Give us a call and we'll help diagnose the issue
            — no obligation, no pressure.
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
              <Link to="/contact">Send a Message</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
