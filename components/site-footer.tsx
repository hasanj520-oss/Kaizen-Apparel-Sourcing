"use client"

import Link from "next/link"
import { Mail, Phone, MapPin, Clock, Linkedin, Facebook, Instagram } from "lucide-react"
import { navLinks, site, whatsappLink } from "@/lib/site"
import { useLanguage } from "@/lib/i18n"

export function SiteFooter() {
  const { t } = useLanguage()

  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl py-14 container-px">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold text-white">Kaizen</span>
              <span className="rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">
                Apparel Sourcing
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-foreground/70">{t("footer.tagline")}</p>
            <div className="mt-5 flex gap-2">
              {[Linkedin, Facebook, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-accent">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-navy-foreground/70 transition-colors hover:text-white">
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-accent">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.slice(5).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-navy-foreground/70 transition-colors hover:text-white">
                    {t(link.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/login" className="text-navy-foreground/70 transition-colors hover:text-white">
                  {t("nav.login")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-accent">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-navy-foreground/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {site.addressLine1}
                  <br />
                  {site.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href={whatsappLink()} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-navy-foreground/60 md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Dhaka, Bangladesh &middot; Serving buyers in USA, Europe &amp; the Middle East</p>
        </div>
      </div>
    </footer>
  )
}
