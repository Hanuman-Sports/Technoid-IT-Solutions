"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Container } from "@/components/ui/layout"
import { ThemeToggle } from "@/components/ui/theme-toggle"

const navLinks = [
  { name: "Work", href: "#work" },
  { name: "Services", href: "#services" },
  { name: "Studio", href: "#studio" },
  { name: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/80 shadow-soft backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <Container size="wide" className="flex h-16 items-center justify-between">
        <Link href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-semibold tracking-tight">
            Technoid
          </span>
          <span className="hidden font-mono text-caption uppercase tracking-[0.25em] text-muted-foreground xs:inline">
            engineering
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
          <ThemeToggle />
          <Link
            href="#contact"
            className="inline-flex h-9 items-center rounded-md bg-primary px-4 font-mono text-caption uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start
          </Link>
        </div>

        <button
          className="p-2 text-foreground md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <div
        className={[
          "overflow-hidden border-t border-border bg-background transition-all duration-300 md:hidden",
          isOpen
            ? "max-h-[600px] opacity-100"
            : "pointer-events-none max-h-0 opacity-0",
        ].join(" ")}
      >
        <Container size="wide" className="flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="border-b border-border py-3 font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-4 flex items-center justify-between gap-3">
            <ThemeToggle />
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="inline-flex h-10 flex-1 items-center justify-center rounded-md bg-primary font-mono text-caption uppercase tracking-[0.2em] text-primary-foreground"
            >
              Start
            </Link>
          </div>
        </Container>
      </div>
    </nav>
  )
}