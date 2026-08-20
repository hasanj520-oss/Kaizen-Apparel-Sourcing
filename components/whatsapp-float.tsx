"use client"

import { MessageCircle } from "lucide-react"
import { whatsappLink } from "@/lib/site"

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello Kaizen Apparel Sourcing, I would like to make an inquiry.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-semibold text-white shadow-lift transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
