import { Container, Section } from "@/components/ui/layout"
import { Reveal } from "@/components/ui/reveal"

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "We interrogate the business, constraints, and ambition. Two weeks of structured discovery produces a roadmap everyone believes in.",
  },
  {
    num: "02",
    title: "Architecture",
    desc: "Solutions architects design the system — data model, security posture, deployment topology — before a line of production code.",
  },
  {
    num: "03",
    title: "Build",
    desc: "Fortnightly increments, working software at every demo, shared board visible at any hour. No black boxes.",
  },
  {
    num: "04",
    title: "Launch & Scale",
    desc: "Zero-downtime rollout, observability from day one, and an optimisation loop that keeps the platform fast as usage compounds.",
  },
]

export function Process() {
  return (
    <Section size="lg" id="process" className="border-t border-border">
      <Container size="wide" className="flex flex-col gap-12">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-caption uppercase tracking-[0.25em] text-primary">
            Method
          </p>
          <h2 className="mt-3 text-h2 text-balance">
            A process built <span className="text-gradient">for certainty.</span>
          </h2>
        </Reveal>

        <div className="flex flex-col">
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.06}>
              <div className="flex gap-6 md:gap-10">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-caption font-bold text-primary-foreground">
                    {step.num}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="my-2 w-px flex-1 bg-border" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <div className="rounded-lg border border-border bg-card/40 p-6 transition-colors hover:border-primary/60">
                    <h3 className="mb-2 text-h3">{step.title}</h3>
                    <p className="text-small leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}