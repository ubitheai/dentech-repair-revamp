import { useEffect } from "react"
import { useLocation } from "react-router-dom"

interface SEOProps {
  title?: string
  description?: string
  ogImage?: string
}

const SITE_NAME = "DenTech Repair"
const DEFAULT_DESC =
  "Expert computer repair, network setup, and IT support in Denver. Professional service with experienced technicians. Call 303-549-8538 today!"
const SITE_URL = "https://dentechrepair.com"

export default function SEO({
  title,
  description = DEFAULT_DESC,
  ogImage = "/dentech-logo.png",
}: SEOProps) {
  const location = useLocation()

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} - Professional IT & Computer Repair Services`

    document.title = fullTitle

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)
      if (!el) {
        el = document.createElement("meta")
        el.setAttribute(name.startsWith("og:") ? "property" : "name", name)
        document.head.appendChild(el)
      }
      el.setAttribute("content", content)
    }

    setMeta("description", description)
    setMeta("og:title", fullTitle)
    setMeta("og:description", description)
    setMeta("og:url", `${SITE_URL}${location.pathname}`)
    setMeta("og:image", ogImage)
    setMeta("twitter:title", fullTitle)
    setMeta("twitter:description", description)
    setMeta("twitter:image", ogImage)
  }, [title, description, ogImage, location.pathname])

  return null
}
