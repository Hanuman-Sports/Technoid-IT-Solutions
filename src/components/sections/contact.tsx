"use client"

import { ArrowRight } from "lucide-react"
import { Container, Section } from "@/components/ui/layout"
import { Reveal } from "@/components/ui/reveal"

const details = [
  { label: "Studio", value: "San Francisco, CA 94105" },
  { label: "Email", value: "hello@technoiditsolutions.com" },
  { label: "Phone", value: "+1 (415) 555-0198" },
  { label: "Hours", value: "Mon – Fri, 09:00 – 18:00" },
]

const fieldClass =
  "w-full rounded-md border border-input bg-background px-4 py-3 text-small text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"

export function Contact() {
  return (
    <Section size="lg" id="contact" className="border-t border-border">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <p className="font-mono text-caption uppercase tracking-[0.25em] text-primary">
              Contact
            </p>
            <h2 className="text-h2 text-balance">
              Tell us what you&rsquo;re{" "}
              <span className="text-gradient">building.</span>
            </h2>
            <p className="text-body leading-relaxed text-muted-foreground">
              Every engagement starts with a conversation. We reply to serious
              enquiries within one business day.
            </p>

            <dl className="mt-2 border-t border-border">
              {details.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 border-b border-border py-4"
                >
                  <dt className="font-mono text-caption uppercase tracking-[0.18em] text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="ml-auto text-right text-small text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              className="flex flex-col gap-6 rounded-lg border border-border bg-card/30 p-5 sm:p-8"
              onSubmit={(event) => {
                event.preventDefault()
                const formData = new FormData(event.currentTarget)
                const getField = (field: string) => {
                  const value = formData.get(field)
                  return typeof value === "string" ? value : ""
                }
                const name = getField("name")
                const body = [
                  `Name: ${name}`,
                  `Email: ${getField("email")}`,
                  `Company: ${getField("company")}`,
                  `Indicative budget: ${getField("budget")}`,
                  "",
                  "Project brief:",
                  getField("message"),
                ].join("\n")
                const subject = `Project enquiry from ${name}`
                window.location.href = `mailto:hello@technoiditsolutions.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
              }}
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className={fieldClass}
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={fieldClass}
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="company"
                    className="mb-2 block font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    className={fieldClass}
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="budget"
                    className="mb-2 block font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    Indicative budget
                  </label>
                  <input
                    id="budget"
                    name="budget"
                    type="text"
                    className={fieldClass}
                    placeholder="$10k – $25k"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-caption uppercase tracking-[0.2em] text-muted-foreground"
                >
                  Project brief
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className={`${fieldClass} resize-none`}
                  placeholder="What are you building, and by when?"
                />
              </div>
              <div className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div className="flex flex-col gap-1">
                  <a
                    href="mailto:hello@technoiditsolutions.com"
                    className="font-mono text-caption uppercase tracking-[0.14em] text-primary underline-offset-4 hover:underline"
                  >
                    Email us directly
                  </a>
                  <span className="text-caption text-muted-foreground">
                    Opens your email app; you send the message from there.
                  </span>
                </div>
                <button
                  type="submit"
                  className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-caption uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
                >
                  Open email draft
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}