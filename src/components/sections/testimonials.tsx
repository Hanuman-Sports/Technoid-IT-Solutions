import { Container, Section } from "@/components/ui/layout"
import { Reveal } from "@/components/ui/reveal"

const testimonials = [
  {
    quote:
      "Technoid rebuilt our core banking platform without a single minute of downtime. They operate like an extension of our own engineering org.",
    name: "Sarah Chen",
    role: "Chief Technology Officer",
    company: "FinGuard",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "The security posture they designed is now the benchmark we hold every vendor to. Our audits have never been this clean.",
    name: "Marcus Rodriguez",
    role: "VP of Engineering",
    company: "HealthSync",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "From a blank page to a platform serving fifty thousand students in eight weeks. They understood the vision faster than we could brief it.",
    name: "Elena Volkova",
    role: "Founder",
    company: "EduNova",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
  },
]

export function Testimonials() {
  return (
    <Section size="lg" className="border-t border-border">
      <Container size="wide" className="flex flex-col gap-12">
        <Reveal className="flex items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-caption uppercase tracking-[0.25em] text-primary">
              Clients
            </p>
            <h2 className="mt-3 text-h2 text-balance">
              In their <span className="text-gradient">words.</span>
            </h2>
          </div>
          <span className="hidden font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground md:block">
            Selected partners
          </span>
        </Reveal>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className="h-full">
              <figure className="flex h-full flex-col justify-between bg-card p-8">
                <blockquote className="text-h3 font-light leading-snug tracking-tight">
                  <span className="text-primary">&ldquo;</span>
                  {t.quote}
                  <span className="text-primary">&rdquo;</span>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                  <img
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                    decoding="async"
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover grayscale"
                  />
                  <div>
                    <div className="text-small font-medium">{t.name}</div>
                    <div className="font-mono text-caption uppercase tracking-[0.14em] text-muted-foreground">
                      {t.role}, {t.company}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}