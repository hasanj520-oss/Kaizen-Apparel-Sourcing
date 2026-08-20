export const site = {
  name: "Kaizen Apparel Sourcing",
  shortName: "Kaizen",
  tagline: "Readymade Garments Exporter",
  email: "info@kaizenapparelsourcing.com",
  salesEmail: "sales@kaizenapparelsourcing.com",
  phone: "+880 1700 000000",
  whatsapp: "8801700000000", // digits only, used in wa.me links
  addressLine1: "House 42, Road 11, Banani",
  addressLine2: "Dhaka 1213, Bangladesh",
  hours: "Sun – Thu, 9:00 AM – 6:00 PM (GMT+6)",
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function mailtoLink(subject?: string, body?: string) {
  const params = new URLSearchParams()
  if (subject) params.set("subject", subject)
  if (body) params.set("body", body)
  const query = params.toString()
  return `mailto:${site.salesEmail}${query ? `?${query}` : ""}`
}

export const navLinks = [
  { href: "/", key: "nav.home" },
  { href: "/about", key: "nav.about" },
  { href: "/stock-lots", key: "nav.stock" },
  { href: "/fresh-orders", key: "nav.fresh" },
  { href: "/services", key: "nav.services" },
  { href: "/gallery", key: "nav.gallery" },
  { href: "/blog", key: "nav.blog" },
  { href: "/faq", key: "nav.faq" },
  { href: "/contact", key: "nav.contact" },
] as const
