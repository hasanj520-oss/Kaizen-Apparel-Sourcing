import Link from "next/link"
import type { ReactNode, AnchorHTMLAttributes } from "react"
import { Reveal } from "@/components/reveal"

type Variant = "primary" | "navy" | "gold" | "outline" | "ghost"

const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-dark",
  navy: "bg-navy text-navy-foreground hover:bg-navy/90",
  gold: "bg-accent text-accent-foreground hover:brightness-95",
  outline: "border border-border bg-background text-foreground hover:border-primary hover:text-primary",
  ghost: "text-foreground hover:text-primary",
}

export function CTAButton({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  ...rest
}: {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  external?: boolean
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${variants[variant]} ${className}`
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  )
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
        dark ? "text-accent" : "text-primary"
      }`}
    >
      <span className={`h-px w-6 ${dark ? "bg-accent" : "bg-primary"}`} />
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  dark?: boolean
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl ${
          dark ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed text-pretty ${dark ? "text-navy-foreground/70" : "text-muted"}`}>
          {description}
        </p>
      )}
    </div>
  )
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={`py-16 sm:py-20 lg:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl container-px">{children}</div>
    </section>
  )
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  breadcrumb?: string
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-navy-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(198,161,91,0.5), transparent 45%), radial-gradient(circle at 85% 30%, rgba(29,91,191,0.6), transparent 50%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl py-16 container-px sm:py-20 lg:py-24">
        <Reveal>
          {breadcrumb && (
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-navy-foreground/50">{breadcrumb}</p>
          )}
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-navy-foreground/75">{description}</p>
          )}
        </Reveal>
      </div>
    </section>
  )
}
