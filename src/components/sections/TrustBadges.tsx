import { Shield, BadgeCheck, Award, Handshake, Truck, Wrench } from "lucide-react"

const badges = [
  {
    icon: Shield,
    title: "A+ Certified Techs",
    description: "Industry-certified technicians who know their stuff.",
  },
  {
    icon: BadgeCheck,
    title: "Upfront Pricing",
    description: "Free quote before any work starts. No surprises, ever.",
  },
  {
    icon: Award,
    title: "Satisfaction Guarantee",
    description: "If you're not happy, we make it right. Simple as that.",
  },
  {
    icon: Handshake,
    title: "Honest Advice",
    description: "We'll tell you if it's worth fixing — even if it means saying no.",
  },
  {
    icon: Truck,
    title: "Denver Metro Service",
    description: "On-site visits across Denver, Aurora, Lakewood, and beyond.",
  },
  {
    icon: Wrench,
    title: "All Brands Welcome",
    description: "Dell, HP, Apple, Lenovo, ASUS, Microsoft — we fix them all.",
  },
]

export default function TrustBadges() {
  return (
    <section className="py-16 bg-white border-y">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6">
          {badges.map((badge) => (
            <div key={badge.title} className="text-center group">
              <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center mx-auto mb-3 group-hover:bg-brand-100 transition-colors">
                <badge.icon className="h-6 w-6 text-brand-600" />
              </div>
              <h3 className="text-sm font-bold text-brand-900 mb-1">{badge.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
