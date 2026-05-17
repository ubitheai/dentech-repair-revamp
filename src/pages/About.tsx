import { Link } from "react-router-dom"
import {
  Users,
  Heart,
  Shield,
  Phone,
  Wrench,
  Clock,
} from "lucide-react"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import SEO from "../components/SEO"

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
  },
  {
    name: "Sarah Chen",
    role: "IT Support Specialist",
    description: "Expert in remote support, software troubleshooting, and business IT consulting.",
  },
  {
    name: "Mike Rodriguez",
    role: "Hardware Technician",
    description: "Specializes in laptop repairs, data recovery, and custom PC builds.",
  },
]

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about DenTech Repair — Denver's trusted computer repair and IT support team. Experienced, reliable, and community-focused."
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-mountain-gradient overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQ0MCIgaGVpZ2h0PSI0MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMjAwbDIwMC01MCAyMDAtODAgMjAwIDYwIDIwMC0xMjAgMjAwIDkwIDIwMC00MHYyOTBIMHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] bg-cover bg-center opacity-30" />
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
              <div className="bg-mountain-gradient-light rounded-2xl p-8 lg:p-10">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "5+", label: "Years in Business" },
                    { value: "200+", label: "Happy Clients" },
                    { value: "500+", label: "Repairs Done" },
                    { value: "98%", label: "Satisfaction Rate" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-3xl font-bold text-brand-600">{stat.value}</p>
                      <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-brand-100 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 light-section">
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
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all"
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

      {/* Team */}
      <section className="py-20 lg:py-28 bg-white">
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
                className="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition-all group"
              >
                <div className="w-20 h-20 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-200 transition-colors">
                  <Users className="h-10 w-10 text-brand-600" />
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
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQ0MCIgaGVpZ2h0PSIzMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMjAwbDIwMC01MCAyMDAtODAgMjAwIDYwIDIwMC0xMjAgMjAwIDkwIDIwMC00MHYyMDBIMHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] bg-cover bg-center opacity-30" />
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
