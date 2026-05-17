import { Link } from "react-router-dom"
import { Phone, Mail, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/dentech-logo.png"
                alt="DenTech Repair"
                className="h-10 w-10 rounded-lg object-contain brightness-0 invert"
                onError={(e) => { e.currentTarget.style.display = "none" }}
              />
              <div>
                <p className="text-lg font-bold">DenTech Repair</p>
                <p className="text-sm text-brand-300">Denver IT Services</p>
              </div>
            </div>
            <p className="text-brand-200 text-sm leading-relaxed mb-6">
              Professional computer repair and IT support services in Denver, Colorado.
              We keep your technology running smoothly so you can focus on what matters.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-800 hover:bg-brand-700 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href="https://twitter.com/dentechrepair"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-brand-800 hover:bg-brand-700 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-800 hover:bg-brand-700 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-brand-300 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/services", label: "Services" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-brand-200 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-brand-300 mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {[
                "Computer Repair",
                "Laptop Repair",
                "Network Setup",
                "Data Recovery",
                "Virus Removal",
                "IT Support",
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-brand-200 hover:text-white text-sm transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-brand-300 mb-4">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:303-549-8538"
                  className="flex items-start gap-3 text-brand-200 hover:text-white text-sm transition-colors group"
                >
                  <Phone className="h-4 w-4 mt-0.5 text-brand-400 group-hover:text-brand-300 flex-shrink-0" />
                  <span>(303) 549-8538</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@dentechrepair.com"
                  className="flex items-start gap-3 text-brand-200 hover:text-white text-sm transition-colors group"
                >
                  <Mail className="h-4 w-4 mt-0.5 text-brand-400 group-hover:text-brand-300 flex-shrink-0" />
                  <span>info@dentechrepair.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-brand-200 text-sm">
                  <MapPin className="h-4 w-4 mt-0.5 text-brand-400 flex-shrink-0" />
                  <span>Denver, Colorado</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-800 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-brand-400 text-sm">
            &copy; {new Date().getFullYear()} DenTech Repair. All rights reserved.
          </p>
          <p className="text-brand-400 text-sm">
            Serving the Denver Metro Area
          </p>
        </div>
      </div>
    </footer>
  )
}
