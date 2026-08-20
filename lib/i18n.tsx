"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Lang = "en" | "bn"

type Dict = Record<string, { en: string; bn: string }>

// Core UI strings shared across the site. Pages can pass through the `t` helper.
export const dictionary: Dict = {
  "nav.home": { en: "Home", bn: "হোম" },
  "nav.about": { en: "About Us", bn: "আমাদের সম্পর্কে" },
  "nav.stock": { en: "Stock Lots", bn: "স্টক লট" },
  "nav.fresh": { en: "Fresh Orders", bn: "ফ্রেশ অর্ডার" },
  "nav.services": { en: "Services", bn: "সেবা" },
  "nav.gallery": { en: "Gallery", bn: "গ্যালারি" },
  "nav.blog": { en: "Blog", bn: "ব্লগ" },
  "nav.faq": { en: "FAQ", bn: "প্রশ্নোত্তর" },
  "nav.contact": { en: "Contact", bn: "যোগাযোগ" },
  "nav.login": { en: "Buyer Login", bn: "বায়ার লগইন" },

  "cta.viewStock": { en: "View Stock", bn: "স্টক দেখুন" },
  "cta.requestQuote": { en: "Request Quote", bn: "কোটেশন নিন" },
  "cta.getQuote": { en: "Get a Quote", bn: "কোটেশন নিন" },
  "cta.inquire": { en: "Inquire Now", bn: "যোগাযোগ করুন" },
  "cta.whatsapp": { en: "WhatsApp", bn: "হোয়াটসঅ্যাপ" },
  "cta.email": { en: "Email", bn: "ইমেইল" },

  "hero.title": { en: "Global Apparel Sourcing from Bangladesh", bn: "বাংলাদেশ থেকে বিশ্বব্যাপী অ্যাপারেল সোর্সিং" },
  "hero.subtitle": {
    en: "Direct Factory Stock Lots & Fresh Production Orders",
    bn: "সরাসরি ফ্যাক্টরি স্টক লট এবং নতুন প্রোডাকশন অর্ডার",
  },

  "trust.factory": { en: "Direct Factory Access", bn: "সরাসরি ফ্যাক্টরি এক্সেস" },
  "trust.quality": { en: "Quality Control", bn: "কোয়ালিটি কন্ট্রোল" },
  "trust.export": { en: "Worldwide Export", bn: "বিশ্বব্যাপী রপ্তানি" },

  "footer.tagline": {
    en: "Your trusted garments buying house in Bangladesh, connecting global buyers with vetted factories.",
    bn: "বাংলাদেশে আপনার বিশ্বস্ত গার্মেন্টস বায়িং হাউস, বিশ্বব্যাপী বায়ারদের যাচাইকৃত ফ্যাক্টরির সাথে সংযুক্ত করে।",
  },
}

type LanguageContextValue = {
  lang: Lang
  setLang: (l: Lang) => void
  toggle: () => void
  t: (key: string, fallback?: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en")

  useEffect(() => {
    const stored = typeof window !== "undefined" ? (window.localStorage.getItem("kaizen-lang") as Lang | null) : null
    if (stored === "en" || stored === "bn") setLangState(stored)
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    if (typeof window !== "undefined") window.localStorage.setItem("kaizen-lang", l)
  }

  const toggle = () => setLang(lang === "en" ? "bn" : "en")

  const t = (key: string, fallback?: string) => {
    const entry = dictionary[key]
    if (!entry) return fallback ?? key
    return entry[lang]
  }

  return <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}
