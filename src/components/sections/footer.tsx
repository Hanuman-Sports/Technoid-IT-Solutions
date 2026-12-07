import Link from "next/link"
import { Container } from "@/components/ui/layout"

const columns = [
  {
    title: "Studio",
    links: [
      { label: "About", href: "#studio" },
      { label: "Process", href: "#process" },
      { label: "Selected work", href: "#work" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: "Cloud", href: "#services" },
      { label: "Security", href: "#services" },
      { label: "Product engineering", href: "#services" },
      { label: "Data", href: "#services" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container size="wide" className="flex flex-col gap-12 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Link href="#top" className="flex items-baseline gap-2">
              <span className="font-display text-xl font-semibold tracking-tight">
                Technoid
              </span>
              <span className="font-mono text-caption uppercase tracking-[0.25em] text-muted-foreground">
                engineering
              </span>
            </Link>
            <p className="max-w-sm text-small leading-relaxed text-muted-foreground">
              An independent technology studio engineering secure, intelligent
              platforms for ambitious companies.
            </p>
            <a
              href="mailto:hello@technoiditsolutions.com"
              className="self-start border-b-2 border-primary pb-1 font-mono text-caption font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:border-transparent"
            >
              hello@technoiditsolutions.com
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((column) => (
              <div key={column.title}>
                <h4 className="mb-5 font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground">
                  {column.title}
                </h4>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-small text-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-caption uppercase tracking-[0.16em] text-muted-foreground">
            © {new Date().getFullYear()} Technoid IT Solutions
          </p>
          <p className="font-mono text-caption uppercase tracking-[0.16em] text-muted-foreground">
            Designed &amp; engineered in San Francisco
          </p>
        </div>
      </Container>
    </footer>
  )
}