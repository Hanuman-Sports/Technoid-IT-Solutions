import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container, Section } from "@/components/ui/layout"
import { Reveal } from "@/components/ui/reveal"

export function Hero() {
  return (
    <Section
      id="top"
      size="lg"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-border pt-24"
    >
      <Container size="wide" className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="max-w-xl">
          <p className="mb-6 font-mono text-caption uppercase tracking-[0.2em] text-primary">
            Technology, made practical
          </p>
          <h1 className="text-balance text-display">
            Technology that works for your{" "}
            <span className="text-gradient">business.</span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-body leading-relaxed text-muted-foreground sm:text-lg">
            We help teams build and run secure digital products, modern
            infrastructure, and the systems that connect them.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#contact"
              className="group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-5 font-mono text-small uppercase tracking-[0.1em] text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Talk to our team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#work"
              className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-md border border-border px-5 font-mono text-small uppercase tracking-[0.1em] text-foreground transition-colors hover:border-primary/50 hover:bg-card"
            >
              Explore our work
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-5 font-mono text-caption uppercase tracking-[0.1em] text-muted-foreground">
            <span>Cloud &amp; infrastructure</span>
            <span>Security</span>
            <span>Product engineering</span>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-card sm:aspect-[5/4]">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop"
              alt="Colleagues working together around a laptop"
              width={1400}
              height={1120}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/10" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <p className="font-mono text-caption uppercase tracking-[0.18em] text-primary">
                  Built around your team
                </p>
                <p className="mt-2 max-w-xs text-small leading-relaxed text-foreground">
                  Thoughtful engineering for the way your business actually works.
                </p>
              </div>
              <span className="hidden shrink-0 font-mono text-caption text-foreground/70 sm:block">
                01 / 03
              </span>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
