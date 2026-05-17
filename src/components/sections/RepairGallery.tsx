import { useState } from "react"
import { Badge } from "../ui/badge"
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&q=80",
    alt: "Laptop motherboard repair with precision tools",
    label: "Motherboard Diagnostics",
    category: "Repair",
  },
  {
    src: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=600&q=80",
    alt: "Modern repair workbench with multiple devices",
    label: "Full Workbench Setup",
    category: "Workshop",
  },
  {
    src: "https://images.unsplash.com/photo-1530543787849-64ea739b9cc5?w=600&q=80",
    alt: "Data recovery from external hard drive",
    label: "Data Recovery Station",
    category: "Recovery",
  },
  {
    src: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",
    alt: "Switching computer components and wiring",
    label: "Component Upgrade",
    category: "Upgrade",
  },
  {
    src: "https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=600&q=80",
    alt: "Organized tech repair desk with tools",
    label: "Organized Workstation",
    category: "Workshop",
  },
  {
    src: "https://images.unsplash.com/photo-1555532538-dcdbd01d373d?w=600&q=80",
    alt: "Networking and server equipment setup",
    label: "Network Rack Installation",
    category: "Networking",
  },
]

export default function RepairGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)

  const prev = () => {
    if (selectedIndex === null) return
    setSelectedIndex((selectedIndex - 1 + galleryItems.length) % galleryItems.length)
  }

  const next = () => {
    if (selectedIndex === null) return
    setSelectedIndex((selectedIndex + 1) % galleryItems.length)
  }

  return (
    <section className="py-20 lg:py-28 light-section" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-4">
          <Badge className="mb-4 bg-brand-100 text-brand-700 border-brand-200">
            Our Work
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-900 mb-4">
            See What We Do
          </h2>
          <p className="text-gray-600 text-lg">
            A peek inside our workshop — real repairs, real results. Every device tells a story.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {galleryItems.map((item, index) => (
            <button
              key={index}
              onClick={() => openLightbox(index)}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-white text-sm font-medium block">{item.label}</span>
                  <span className="text-white/70 text-xs">{item.category}</span>
                </div>
              </div>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-5 w-5 text-white drop-shadow-lg" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={(e) => { e.stopPropagation(); closeLightbox() }}
            className="absolute top-4 right-4 text-white/80 hover:text-white z-10 p-2"
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 z-10"
            aria-label="Previous"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2 z-10"
            aria-label="Next"
          >
            <ChevronRight className="h-10 w-10" />
          </button>

          <div
            className="max-w-4xl max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryItems[selectedIndex].src.replace("w=600", "w=1200")}
              alt={galleryItems[selectedIndex].alt}
              className="w-full h-full object-contain rounded-lg"
            />
            <div className="text-center mt-4">
              <p className="text-white text-lg font-medium">
                {galleryItems[selectedIndex].label}
              </p>
              <p className="text-white/60 text-sm">{galleryItems[selectedIndex].category}</p>
            </div>
          </div>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {galleryItems.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setSelectedIndex(i) }}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === selectedIndex
                    ? "bg-white w-6"
                    : "bg-white/40 hover:bg-white/70"
                }`}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
