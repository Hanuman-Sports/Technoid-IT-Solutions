import { Container, Section } from "@/components/ui/layout"
import { Reveal } from "@/components/ui/reveal"

const stats = [
  { num: "15", label: "Years in practice" },
  { num: "500+", label: "Platforms shipped" },
  { num: "200+", label: "Partner companies" },
  { num: "99.9%", label: "Measured uptime" },
]

const principles = [
  {
    num: "01",
    title: "Senior only",
    body: "The people in the pitch are the people in the codebase. No bait-and-switch, no junior hand-offs.",
  },
  {
    num: "02",
    title: "Security by default",
    body: "Threat modelling and zero-trust are part of the first sprint, not a compliance afterthought.",
  },
  {
    num: "03",
    title: "Built to outlast",
    body: "We document, test, and hand over systems your own team can confidently own and extend.",
  },
]

export function About() {
  return (
    <Section size="lg" id="studio" className="border-t border-border">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <p className="font-mono text-caption uppercase tracking-[0.25em] text-primary">
              The studio
            </p>
            <h2 className="text-h2 text-balance">
              A small team{" "}
              <span className="text-gradient">with an outsized standard.</span>
            </h2>
            <p className="text-body leading-relaxed text-muted-foreground">
              Founded in 2011. Technoid partners with forward-thinking companies
              to design, build, and scale technology that carries their
              business. We stay deliberately small, maintaining a tight-knit team
              of senior engineers who deliver exceptional results without the
              overhead of large agencies.
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-card p-6 transition-colors hover:bg-muted/50"
                >
                  <div className="font-display text-3xl font-bold tracking-tight">
                    {s.num}
                  </div>
                  <div className="mt-2 font-mono text-caption uppercase leading-tight tracking-[0.14em] text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </Reveal>

            <ul className="mt-10 flex flex-col">
              {principles.map((p, i) => (
                <Reveal key={p.num} delay={i * 0.06}>
                  <li className="border-t border-border py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-caption font-bold uppercase tracking-[0.3em] text-primary">
                        {p.num}
                      </span>
                      <h3 className="text-h3">{p.title}</h3>
                    </div>
                    <p className="mt-1 text-small leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  )
}