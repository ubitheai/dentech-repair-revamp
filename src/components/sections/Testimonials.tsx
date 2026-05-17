import { Star, Quote } from "lucide-react"
import { Badge } from "../ui/badge"

const reviews = [
  {
    name: "Jennifer K.",
    location: "Capitol Hill, Denver",
    rating: 5,
    text: "My laptop completely died the day before a big presentation. DenTech had it diagnosed and running the same afternoon. Saved me. These guys are wizards.",
    service: "Laptop Repair",
    date: "2 weeks ago",
  },
  {
    name: "Marcus T.",
    location: "Highlands, Denver",
    rating: 5,
    text: "Set up a full mesh WiFi network for our 3-story house. No more dead zones. Fair price, clean install, and he walked me through everything. Highly recommend.",
    service: "Network Setup",
    date: "1 month ago",
  },
  {
    name: "Lisa R.",
    location: "Cherry Creek, Denver",
    rating: 5,
    text: "I thought all my family photos were gone after a hard drive crash. DenTech recovered everything. The relief was unreal. Honest pricing and genuine care.",
    service: "Data Recovery",
    date: "3 weeks ago",
  },
  {
    name: "David P.",
    location: "Five Points, Denver",
    rating: 5,
    text: "Been using DenTech for our office IT for 2 years now. Fast response, fair rates, and they actually explain what they're doing. No tech-babble nonsense.",
    service: "IT Support",
    date: "1 month ago",
  },
]

const googleRating = 4.9
const totalReviews = 84

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-4">
          <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
            Real Reviews
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">
            What Denver Neighbors Say
          </h2>
          <p className="text-gray-600 text-lg">
            We let our work speak for itself — but our customers do a pretty good job too.
          </p>
        </div>

        {/* Google Rating Badge */}
        <div className="flex items-center justify-center gap-2 mb-12">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < Math.floor(googleRating)
                    ? "text-yellow-400 fill-yellow-400"
                    : googleRating - i >= 0.5
                    ? "text-yellow-400 fill-yellow-400 opacity-60"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-lg font-bold text-brand-800">{googleRating}</span>
          <span className="text-gray-400">·</span>
          <a
            href="#"
            className="text-brand-600 hover:text-brand-700 text-sm font-medium underline underline-offset-2"
          >
            {totalReviews} Google reviews
          </a>
        </div>

        {/* Review Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-gray-50 rounded-xl p-6 lg:p-8 relative group hover:shadow-lg transition-all"
            >
              <Quote className="absolute top-4 right-4 h-8 w-8 text-brand-200 group-hover:text-brand-300 transition-colors" />
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-4 italic">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-brand-900">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.location}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-brand-100 text-brand-700 text-xs font-medium px-2.5 py-1 rounded-full">
                    {review.service}
                  </span>
                  <p className="text-xs text-gray-400 mt-1">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leave a Review CTA */}
        <div className="text-center mt-10">
          <p className="text-gray-500 text-sm mb-3">
            Had a good experience? Help others find us.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-medium text-sm underline underline-offset-2"
          >
            Leave a Google Review
            <Star className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
