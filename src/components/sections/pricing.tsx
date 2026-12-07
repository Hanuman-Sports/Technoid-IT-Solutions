import { Check } from "lucide-react"
import Link from "next/link"
import { Container, Section } from "@/components/ui/layout"
import { Reveal } from "@/components/ui/reveal"

const plans = [
  {
    name: "Starter",
    price: "4,999",
    unit: "engagement",
    desc: "For founders validating a first product with a focused scope.",
    features: [
      "Discovery workshop",
      "Custom web application",
      "Up to 5 core screens",
      "30 days post-launch support",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "12,999",
    unit: "engagement",
    desc: "For scaling teams that need a production platform from day one.",
    features: [
      "Full platform build",
      "Third-party integrations",
      "Advanced analytics",
      "User authentication",
      "60 days post-launch support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    unit: "retainer",
    desc: "For organisations with compliance and reliability requirements.",
    features: [
      "Dedicated engineering pod",
      "Zero-trust security design",
      "Compliance & audit support",
      "24/7 on-call & SRE",
    ],
    popular: false,
  },
]

export function Pricing() {
  return (
    <Section size="lg" id="pricing" className="border-t border-border">
      <Container size="wide" className="flex flex-col gap-12">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-caption uppercase tracking-[0.25em] text-primary">
            Engagement
          </p>
          <h2 className="mt-3 text-h2 text-balance">
            Transparent <span className="text-gradient">pricing.</span>
          </h2>
          <p className="mt-4 text-body leading-relaxed text-muted-foreground">
            Fixed-scope engagements with clear deliverables. No hourly billing
            surprises.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.07} className="h-full">
              <div
                className={[
                  "relative flex h-full flex-col rounded-lg border-2 p-8 transition-all duration-300",
                  plan.popular
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card/40 hover:-translate-y-1 hover:border-primary/60",
                ].join(" ")}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-background px-3 py-1 font-mono text-caption uppercase tracking-[0.3em] text-primary">
                    Most chosen
                  </span>
                )}
                <h3 className="text-h3">{plan.name}</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  {plan.price === "Custom" ? (
                    <span className="font-display text-4xl font-bold">Custom</span>
                  ) : (
                    <>
                      <span className="font-mono text-small opacity-70">$</span>
                      <span className="font-display text-4xl font-bold">
                        {plan.price}
                      </span>
                    </>
                  )}
                  <span className="font-mono text-caption uppercase tracking-[0.14em] opacity-70">
                    / {plan.unit}
                  </span>
                </div>
                <p className="mt-4 text-small leading-relaxed opacity-80">
                  {plan.desc}
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-small">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" />
                      <span className="opacity-90">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#contact"
                  className={[
                    "mt-8 flex h-11 w-full items-center justify-center rounded-md font-mono text-caption uppercase tracking-[0.2em] transition-colors",
                    plan.popular
                      ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                      : "bg-primary text-primary-foreground hover:bg-primary/90",
                  ].join(" ")}
                >
                  Begin
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}