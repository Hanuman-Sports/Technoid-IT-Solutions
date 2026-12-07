import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Container, Section } from "@/components/ui/layout"
import { Reveal } from "@/components/ui/reveal"

export function CTA() {
  return (
    <Section
      size="lg"
      className="relative overflow-hidden border-t border-border bg-gradient-to-b from-background via-muted/30 to-primary/5"
    >
      <div className="pointer-events-none absolute inset-0 bg-glow" />
      <Container size="content" className="relative z-10 text-center">
        <Reveal>
          <p className="font-mono text-caption uppercase tracking-[0.25em] text-primary">
            Next step
          </p>
          <h2 className="mt-4 text-h2 text-balance">
            Let&rsquo;s build something{" "}
            <span className="text-gradient">that lasts.</span>
          </h2>
          <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-4">
            <Link
              href="#contact"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-8 font-mono text-small uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Start a project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="mailto:hello@technoiditsolutions.com"
              className="border-b-2 border-primary pb-1 font-mono text-caption font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:border-transparent"
            >
              hello@technoiditsolutions.com
            </a>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}