import { ArrowUpRight } from "lucide-react"
import { Container, Section } from "@/components/ui/layout"
import { Reveal } from "@/components/ui/reveal"

const projects = [
  {
    id: "01",
    title: "FinGuard Enterprise",
    category: "Fintech",
    year: "2025",
    desc: "Core banking platform rebuilt on a zero-trust foundation with real-time fraud detection.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "02",
    title: "HealthSync",
    category: "Healthcare",
    year: "2024",
    desc: "HIPAA-compliant telehealth network connecting patients and clinicians across twelve markets.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "03",
    title: "LogiFlow",
    category: "Logistics",
    year: "2024",
    desc: "AI-assisted supply chain optimisation that cut average delivery times by forty percent.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "04",
    title: "EduNova",
    category: "EdTech",
    year: "2023",
    desc: "Next-generation learning platform serving more than fifty thousand students worldwide.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
  },
]

export function CaseStudies() {
  return (
    <Section size="lg" id="work" className="border-t border-border">
      <Container size="wide" className="flex flex-col gap-12">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-caption uppercase tracking-[0.25em] text-primary">
            Selected work
          </p>
          <h2 className="mt-3 text-h2 text-balance">
            Evidence, <span className="text-gradient">not promises.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card/40 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60">
                <a
                  href="#contact"
                  aria-label={`Discuss a project like ${p.title}`}
                  className="block aspect-[4/3] overflow-hidden"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={900}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="font-mono text-caption uppercase tracking-[0.15em] text-primary">
                      {p.id}
                    </span>
                    <span className="h-px flex-1 bg-border" />
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <h3 className="text-h3 transition-colors group-hover:text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-small text-muted-foreground">
                    {p.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-2 font-mono text-caption uppercase tracking-[0.1em] text-muted-foreground">
                    <span className="rounded-sm border border-border px-2 py-0.5">
                      {p.category}
                    </span>
                    <span className="rounded-sm border border-border px-2 py-0.5">
                      {p.year}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}