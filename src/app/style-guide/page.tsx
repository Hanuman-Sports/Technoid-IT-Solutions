import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Button } from "@/components/ui/button"
import { Container, Grid, Section } from "@/components/ui/layout"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const swatches = [
  { name: "Background", token: "--background" },
  { name: "Foreground", token: "--foreground" },
  { name: "Card", token: "--card" },
  { name: "Primary", token: "--primary" },
  { name: "Secondary", token: "--secondary" },
  { name: "Muted", token: "--muted" },
  { name: "Muted Foreground", token: "--muted-foreground" },
  { name: "Border", token: "--border" },
] as const

const typeScale = [
  { token: "display", className: "text-display", sample: "Built for the next era.", spec: "600 · 1.05 lh" },
  { token: "h1", className: "text-h1", sample: "Heading one", spec: "600 · 1.10 lh" },
  { token: "h2", className: "text-h2", sample: "Heading two", spec: "600 · 1.15 lh" },
  { token: "h3", className: "text-h3", sample: "Heading three", spec: "600 · 1.25 lh" },
  { token: "body", className: "text-body", sample: "Body text — the quick brown fox jumps over the lazy dog.", spec: "400 · 1.65 lh" },
  { token: "small", className: "text-small", sample: "Small text for supporting copy and metadata.", spec: "400 · 1.50 lh" },
  { token: "caption", className: "text-caption", sample: "CAPTION LABEL", spec: "500 · 1.40 lh" },
] as const

const containerSizes = [
  { size: "reading", label: "reading", width: "44rem", desc: "Long-form prose", bar: "max-w-reading" },
  { size: "content", label: "content", width: "64rem", desc: "Default page content", bar: "max-w-content" },
  { size: "wide", label: "wide", width: "80rem", desc: "Galleries & grids", bar: "max-w-wide" },
] as const

const sectionSizes = [
  { size: "sm", label: "sm", value: "2.5rem → 3.5rem" },
  { size: "md", label: "md", value: "5rem → 7rem" },
  { size: "lg", label: "lg", value: "7rem → 9rem" },
] as const

export default function StyleGuidePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <Container size="wide" className="flex h-16 items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-semibold tracking-tight">
              Technoid
            </span>
            <span className="font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground">
              Design System
            </span>
          </div>
          <ThemeToggle />
        </Container>
      </header>

      <main id="content">
        <Section size="lg">
          <Container size="content" className="flex flex-col gap-3">
            <p className="font-mono text-caption uppercase tracking-[0.25em] text-primary">
              Phase 1
            </p>
            <h1 className="max-w-2xl text-display text-balance">
              Design system &amp; global layout
            </h1>
            <p className="max-w-xl text-body text-muted-foreground">
              A minimalist, content-first foundation for Technoid IT Solutions.
              Toggle the theme to verify both palettes.
            </p>
          </Container>
        </Section>

        <Section size="md" className="border-t border-border">
          <Container size="wide" className="flex flex-col gap-6">
            <div className="flex items-end justify-between">
              <h2 className="text-h2">Colour palette</h2>
              <span className="font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground">
                HSL tokens
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {swatches.map((s) => (
                <div
                  key={s.token}
                  className="overflow-hidden rounded-lg border border-border"
                >
                  <div
                    className="h-20 w-full border-b border-border"
                    style={{ backgroundColor: `hsl(var(${s.token}))` }}
                  />
                  <div className="flex flex-col gap-0.5 p-3">
                    <span className="text-small font-medium">{s.name}</span>
                    <span className="font-mono text-caption text-muted-foreground">
                      {s.token}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section size="md" className="border-t border-border">
          <Container size="wide" className="flex flex-col gap-6">
            <div className="flex items-end justify-between">
              <h2 className="text-h2">Typography</h2>
              <span className="font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground">
                Space Grotesk / Inter
              </span>
            </div>
            <div className="overflow-hidden rounded-lg border border-border">
              {typeScale.map((row) => (
                <div
                  key={row.token}
                  className="flex flex-col gap-2 border-b border-border p-5 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-caption uppercase tracking-[0.2em] text-primary">
                      {row.token}
                    </p>
                    <p className={`mt-1 truncate ${row.className}`}>{row.sample}</p>
                  </div>
                  <span className="shrink-0 font-mono text-caption text-muted-foreground">
                    {row.spec}
                  </span>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section size="md" className="border-t border-border">
          <Container size="wide" className="flex flex-col gap-10">
            <div className="flex items-end justify-between">
              <h2 className="text-h2">Layout system</h2>
              <span className="font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground">
                12-col · xs → 2xl
              </span>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-h3">Container widths</h3>
              <div className="flex flex-col gap-3">
                {containerSizes.map((c) => (
                  <div key={c.size} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between font-mono text-caption uppercase tracking-[0.16em] text-muted-foreground">
                      <span>{c.label}</span>
                      <span>
                        {c.width} · {c.desc}
                      </span>
                    </div>
                    <div className="h-10 w-full rounded-md border border-border bg-muted/40">
                      <div
                        className={`h-full rounded-md bg-primary/15 ring-1 ring-inset ring-primary/30 ${c.bar}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-h3">12-column grid</h3>
              <Grid className="grid-cols-4 gap-2 lg:grid-cols-page">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex h-12 items-center justify-center rounded-md border border-border bg-muted/40 font-mono text-caption text-muted-foreground"
                  >
                    {i + 1}
                  </div>
                ))}
              </Grid>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-h3">Section spacing</h3>
              <div className="flex flex-col gap-2">
                {sectionSizes.map((s) => (
                  <div
                    key={s.size}
                    className="flex items-center justify-between rounded-md border border-border bg-card px-4 py-3"
                  >
                    <span className="font-mono text-caption uppercase tracking-[0.16em] text-primary">
                      {s.label}
                    </span>
                    <span className="font-mono text-caption text-muted-foreground">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        <Section size="md" className="border-t border-border">
          <Container size="wide" className="flex flex-col gap-6">
            <h2 className="text-h2">Components</h2>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Sample card</CardTitle>
                  <CardDescription>
                    A surface built from the card, border and muted tokens.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-small text-muted-foreground">
                    Content-first layout with accessible contrast in both themes.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button size="sm">Primary</Button>
                  <Button size="sm" variant="outline">
                    Outline
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Buttons</CardTitle>
                  <CardDescription>All variants and sizes.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap items-center gap-3">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                </CardContent>
                <CardFooter>
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </CardFooter>
              </Card>
            </div>
          </Container>
        </Section>
      </main>

      <footer className="border-t border-border">
        <Container
          size="wide"
          className="flex flex-col gap-1 py-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground">
            © {new Date().getFullYear()} Technoid IT Solutions
          </p>
          <p className="font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground">
            Phase 1 — Foundation
          </p>
        </Container>
      </footer>
    </div>
  )
}