import { useState, useEffect, useCallback } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X, Phone } from "lucide-react"
import { cn } from "../../lib/utils"
import { scrollToSection } from "../../hooks/useScrollTo"

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services", sectionId: "services" },
  { to: "/about", label: "About", sectionId: "about" },
  { to: "/contact", label: "Contact" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === "/"

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  const handleNavClick = useCallback(
    (e: React.MouseEvent, _to: string, sectionId?: string) => {
      // On the Home page, scroll to the section instead of navigating
      if (isHome && sectionId) {
        e.preventDefault()
        setMobileOpen(false)
        scrollToSection(sectionId)
      }
    },
    [isHome]
  )

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="relative">
              <img
                src="/dentech-logo.png"
                alt="DenTech Repair"
                className="h-10 w-10 rounded-lg object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                }}
              />
              <div className="absolute -inset-1 bg-brand-500/20 rounded-lg blur group-hover:bg-brand-500/30 transition-all" />
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "text-lg font-bold tracking-tight transition-colors",
                scrolled ? "text-brand-800" : "text-white"
              )}>
                DenTech Repair
              </span>
              <span className={cn(
                "text-xs font-medium -mt-1 transition-colors",
                scrolled ? "text-brand-600" : "text-white/80"
              )}>
                Denver IT Services
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={(e) => handleNavClick(e, link.to, link.sectionId)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  location.pathname === link.to
                    ? scrolled
                      ? "bg-brand-100 text-brand-700"
                      : "bg-white/20 text-white"
                    : scrolled
                    ? "text-gray-600 hover:text-brand-700 hover:bg-brand-50"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:303-549-8538"
              className={cn(
                "ml-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                scrolled
                  ? "bg-brand-600 text-white hover:bg-brand-700"
                  : "bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm"
              )}
            >
              <Phone className="h-4 w-4" />
              (303) 549-8538
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors",
              scrolled ? "text-brand-800 hover:bg-brand-50" : "text-white hover:bg-white/10"
            )}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden transition-all duration-300 overflow-hidden",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="bg-white/95 backdrop-blur-md border-t px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={(e) => handleNavClick(e, link.to, link.sectionId)}
              className={cn(
                "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                location.pathname === link.to
                  ? "bg-brand-100 text-brand-700"
                  : "text-gray-600 hover:bg-brand-50 hover:text-brand-700"
              )}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:303-549-8538"
            className="flex items-center gap-2 px-4 py-3 rounded-lg bg-brand-600 text-white font-semibold text-sm"
          >
            <Phone className="h-4 w-4" />
            Call (303) 549-8538
          </a>
        </div>
      </div>
    </header>
  )
}
