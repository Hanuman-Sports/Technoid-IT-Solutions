import {
  Cloud,
  ShieldCheck,
  Code2,
  Smartphone,
  Database,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { Container, Section } from "@/components/ui/layout"
import { Reveal } from "@/components/ui/reveal"

interface Service {
  id: string
  title: string
  desc: string
  icon: LucideIcon
  tags: string[]
}

const services: Service[] = [
  {
    id: "01",
    title: "Cloud Infrastructure",
    desc: "Multi-cloud architecture on AWS, Azure, and GCP. Kubernetes orchestration, serverless functions, and cost-optimized foundations that scale with your business.",
    icon: Cloud,
    tags: ["AWS", "Azure", "GCP", "Kubernetes", "Terraform"],
  },
  {
    id: "02",
    title: "Zero-Trust Security",
    desc: "Security by design. Penetration testing, SIEM integration, compliance frameworks, and zero-trust architecture built into the first sprint — not an afterthought.",
    icon: ShieldCheck,
    tags: ["Zero-Trust", "SOC", "AppSec", "Compliance", "ISO 27001"],
  },
  {
    id: "03",
    title: "Product Engineering",
    desc: "Bespoke web platforms and APIs with modern stacks. Designed around your workflows, not ours — fast, scalable, and maintainable codebases that grow with you.",
    icon: Code2,
    tags: ["Next.js", "Node.js", "Python", "APIs", "Microservices"],
  },
  {
    id: "04",
    title: "Mobile Applications",
    desc: "Native and cross-platform iOS and Android apps with the polish of a category leader. We combine performance with beautiful UI/UX that users love.",
    icon: Smartphone,
    tags: ["React Native", "Flutter", "Swift", "Kotlin", "Cross-platform"],
  },
  {
    id: "05",
    title: "Data & Intelligence",
    desc: "Modern data pipelines, BI dashboards, and applied machine learning that turn raw information into real-time business decisions and actionable insights.",
    icon: Database,
    tags: ["Warehousing", "BI", "ML", "Analytics", "AI"],
  },
  {
    id: "06",
    title: "DevOps & Reliability",
    desc: "Automated delivery, infrastructure as code, and site reliability engineering for zero-downtime releases at any scale. Monitoring, alerting, and optimization included.",
    icon: Zap,
    tags: ["CI/CD", "IaC", "SRE", "Observability", "Monitoring"],
  },
]

export function Services() {
  return (
    <Section size="lg" id="services" className="border-t border-border">
      <Container size="wide" className="flex flex-col gap-12">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-caption uppercase tracking-[0.25em] text-primary">
            Capabilities
          </p>
          <h2 className="mt-3 text-h2 text-balance">
            What we <span className="text-gradient">engineer.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.id} delay={i * 0.05} className="h-full">
                <article className="group flex h-full flex-col rounded-lg border border-border bg-card/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:bg-card">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-caption uppercase tracking-[0.15em] text-muted-foreground">
                      {s.id}
                    </span>
                  </div>
                  <h3 className="mb-3 text-h3 transition-colors group-hover:text-primary">
                    {s.title}
                  </h3>
                  <p className="mb-5 text-small leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-border px-2 py-0.5 font-mono text-caption uppercase tracking-[0.12em] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}