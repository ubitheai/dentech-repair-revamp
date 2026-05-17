import { MapPin, Phone } from "lucide-react"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"

const areas = [
  "Denver", "Aurora", "Lakewood", "Englewood",
  "Littleton", "Wheat Ridge", "Arvada", "Centennial",
]

export default function ServiceArea() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
              Service Area
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-6">
              Serving the Front Range
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Based in Denver, we provide on-site and drop-off service across the 
              entire metro area. If you're within ~25 miles of downtown Denver, 
              we'll come to you.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {areas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 text-sm text-gray-700"
                >
                  <MapPin className="h-3.5 w-3.5 text-brand-500 flex-shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="bg-brand-600 hover:bg-brand-700">
                <a href="tel:303-549-8538">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (303) 549-8538
                </a>
              </Button>
              <p className="text-sm text-gray-500 self-center">
                or stop by — we're just off I-25
              </p>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="relative">
            <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-square lg:aspect-[4/3] flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="h-12 w-12 text-brand-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-brand-900 mb-2">Denver, CO</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Denver Metro Area — We Come to You
                </p>
                <a
                  href={`https://maps.google.com/?q=DenTech+Repair+Denver+CO`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-600 hover:text-brand-700 text-sm font-medium underline underline-offset-2"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
