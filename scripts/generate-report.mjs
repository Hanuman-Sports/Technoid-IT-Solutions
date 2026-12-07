/**
 * Technoid IT Solutions — Phase Report generator
 * Template: NextGen IT
 *
 * Run: npm run report
 * Output: Technoid_Website_Report.pdf
 */
import PDFDocument from "pdfkit"
import { createWriteStream } from "node:fs"

const NAVY = "#0B0D12"
const NAVY_SOFT = "#151A24"
const CYAN = "#1AE5E5"
const INK = "#0B0D12"
const PAPER = "#F5F7FA"
const MUTED = "#5B6472"
const LINE = "#E2E6EC"
const BODY = "#333B47"

const OUT = "Technoid_Website_Report.pdf"
const GENERATED = new Date().toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
})

const phases = [
  {
    n: "01",
    name: "Foundation",
    scope: "Design system, colour + type tokens, global layout, style guide",
    status: "Complete",
  },
  {
    n: "02",
    name: "Page Sections",
    scope: "Navbar, hero, services, selected work, about, pricing, contact, footer",
    status: "Complete",
  },
  {
    n: "03",
    name: "Motion & Interactivity",
    scope: "Scroll reveals, micro-interactions, form behaviour and validation",
    status: "Planned",
  },
  {
    n: "04",
    name: "QA & Launch",
    scope: "Accessibility, responsive QA, SEO, performance, production build",
    status: "Planned",
  },
]

const colors = [
  ["Background", "222 8% 5%", "0 0% 100%"],
  ["Foreground", "0 0% 96%", "222 8% 8%"],
  ["Card", "222 8% 8%", "0 0% 100%"],
  ["Primary / Accent", "180 80% 50%", "180 85% 32%"],
  ["Secondary", "222 8% 12%", "222 8% 96%"],
  ["Muted", "222 8% 12%", "222 8% 96%"],
  ["Muted Foreground", "222 6% 65%", "222 6% 40%"],
  ["Border", "222 8% 18%", "222 8% 90%"],
]

const typeRows = [
  ["display", "Space Grotesk", "clamp(2.5–4.5rem) · 600 · 1.05"],
  ["h1", "Space Grotesk", "clamp(2–3.25rem) · 600 · 1.10"],
  ["h2", "Space Grotesk", "clamp(1.75–2.5rem) · 600 · 1.15"],
  ["h3", "Space Grotesk", "1.5rem · 600 · 1.25"],
  ["body", "Inter", "1rem · 400 · 1.65"],
  ["small", "Inter", "0.875rem · 400 · 1.50"],
  ["caption", "Inter", "0.75rem · 500 · 1.40"],
]

const deliverables = [
  "Next.js 14 App Router + src/ directory, TypeScript strict mode",
  "TailwindCSS 3 design system with class-based dark mode",
  "Dark navy (222 8% 5%) + cyan accent (180 80% 50%) palette",
  "next/font typography: Space Grotesk (display) + Inter (body)",
  "Global layout with metadata, Open Graph and viewport",
  "Reusable Button, Card and ThemeToggle primitives",
  "Responsive layout system: container widths, 12-column grid, section rhythm, xs–2xl breakpoints",
  "Responsive style-guide page validating tokens in both themes",
]

const layoutRows = [
  ["container.reading", "44rem", "Long-form prose"],
  ["container.content", "64rem", "Default page content"],
  ["container.wide", "80rem", "Galleries & grids"],
  ["grid.page", "repeat(12, 1fr)", "12-column grid"],
  ["spacing.section", "2.5 → 9rem", "Section rhythm"],
  ["breakpoint.xs", "480px", "Small phones"],
  ["breakpoint.2xl", "1536px", "Large desktop"],
]

const doc = new PDFDocument({
  size: "A4",
  margin: 48,
  compress: true,
  info: {
    Title: "Technoid IT Solutions — Website Redesign Report",
    Author: "Technoid IT Solutions",
    Subject: "Phased redesign report (NextGen IT template)",
  },
})

doc.pipe(createWriteStream(OUT))

const PAGE_W = doc.page.width
const PAGE_H = doc.page.height
const CONTENT_W = PAGE_W - 96
let pageNo = 0

function cover() {
  doc.rect(0, 0, PAGE_W, PAGE_H).fill(NAVY)
  doc.rect(0, 0, 10, PAGE_H).fill(CYAN)

  doc
    .fillColor(CYAN)
    .font("Helvetica-Bold")
    .fontSize(11)
    .text("NEXTGEN IT  ·  TEMPLATE", 64, 90, { characterSpacing: 3 })

  doc
    .fillColor(PAPER)
    .font("Helvetica-Bold")
    .fontSize(40)
    .text("Technoid IT Solutions", 64, 150, { width: CONTENT_W })

  doc
    .fillColor(CYAN)
    .font("Helvetica-Bold")
    .fontSize(40)
    .text("Website Redesign", 64, 200, { width: CONTENT_W })

  doc
    .fillColor("#AEB6C2")
    .font("Helvetica")
    .fontSize(14)
    .text(
      "A phased report covering the design system, global layout and page sections for a modern, minimalist studio website.",
      64,
      268,
      { width: CONTENT_W - 90, lineGap: 4 }
    )

  doc
    .fillColor(NAVY_SOFT)
    .rect(64, 360, CONTENT_W, 120)
    .fill()
    .strokeColor("#2A3240")
    .lineWidth(1)
    .rect(64, 360, CONTENT_W, 120)
    .stroke()

  const meta = [
    ["Client", "Technoid IT Solutions"],
    ["Deliverable", "Phase 1–2 · Foundation + Sections"],
    ["Generated", GENERATED],
    ["Stack", "Next.js 14 · React 18 · TS · Tailwind 3"],
  ]
  meta.forEach((row, i) => {
    const y = 382 + i * 24
    doc
      .fillColor(CYAN)
      .font("Helvetica-Bold")
      .fontSize(9)
      .text(row[0].toUpperCase(), 84, y, { width: 120 })
    doc
      .fillColor(PAPER)
      .font("Helvetica")
      .fontSize(11)
      .text(row[1], 210, y - 1, { width: CONTENT_W - 160 })
  })

  doc
    .fillColor("#6B7482")
    .font("Helvetica")
    .fontSize(9)
    .text("Confidential — prepared with the NextGen IT report template.", 64, PAGE_H - 72, {
      width: CONTENT_W,
    })
}

function contentStart() {
  doc.addPage()
  pageNo += 1

  const margins = doc.page.margins
  doc.page.margins.top = 0
  doc.page.margins.bottom = 0

  doc.rect(0, 0, PAGE_W, 64).fill(NAVY)
  doc.rect(0, 64, PAGE_W, 3).fill(CYAN)
  doc
    .fillColor(PAPER)
    .font("Helvetica-Bold")
    .fontSize(12)
    .text("Technoid IT Solutions", 48, 24, { width: 300 })
  doc
    .fillColor(CYAN)
    .font("Helvetica-Bold")
    .fontSize(9)
    .text("NEXTGEN IT TEMPLATE", PAGE_W - 248, 27, {
      width: 200,
      align: "right",
      characterSpacing: 2,
    })

  doc
    .strokeColor(LINE)
    .lineWidth(1)
    .moveTo(48, PAGE_H - 44)
    .lineTo(PAGE_W - 48, PAGE_H - 44)
    .stroke()
  doc
    .fillColor(MUTED)
    .font("Helvetica")
    .fontSize(8)
    .text("Technoid IT Solutions — Website Redesign Report", 48, PAGE_H - 34, {
      width: 300,
    })
  doc
    .fillColor(MUTED)
    .font("Helvetica-Bold")
    .fontSize(8)
    .text(`Page ${pageNo}`, PAGE_W - 148, PAGE_H - 34, {
      width: 100,
      align: "right",
    })

  doc.page.margins.top = margins.top
  doc.page.margins.bottom = margins.bottom
  doc.y = 104
}

function sectionTitle(text) {
  doc
    .fillColor(INK)
    .font("Helvetica-Bold")
    .fontSize(20)
    .text(text, { width: CONTENT_W })
  doc.moveDown(0.6)
}

function body(text) {
  doc
    .fillColor(BODY)
    .font("Helvetica")
    .fontSize(11)
    .text(text, { width: CONTENT_W, lineGap: 3 })
  doc.moveDown(0.6)
}

function table(headers, rows, widths) {
  const x = 48
  const y = doc.y
  const rowH = 26

  doc.rect(x, y, CONTENT_W, rowH).fill(NAVY)
  let cx = x
  doc.fillColor(PAPER).font("Helvetica-Bold").fontSize(9)
  headers.forEach((h, i) => {
    doc.text(h.toUpperCase(), cx + 10, y + 9, { width: widths[i] - 16 })
    cx += widths[i]
  })

  rows.forEach((row, r) => {
    const ry = y + rowH + r * rowH
    if (r % 2 === 1) doc.rect(x, ry, CONTENT_W, rowH).fill("#F0F3F7")
    cx = x
    doc.fillColor(INK).font("Helvetica").fontSize(10)
    row.forEach((cell, i) => {
      doc.text(String(cell), cx + 10, ry + 8, { width: widths[i] - 16 })
      cx += widths[i]
    })
  })

  doc
    .strokeColor(LINE)
    .lineWidth(1)
    .rect(x, y, CONTENT_W, rowH + rows.length * rowH)
    .stroke()

  doc.y = y + rowH + rows.length * rowH + 16
}

function bullets(items) {
  items.forEach((item) => {
    const y = doc.y
    doc.fillColor(CYAN).circle(54, y + 6, 2.5).fill()
    doc
      .fillColor(BODY)
      .font("Helvetica")
      .fontSize(11)
      .text(item, 68, y, { width: CONTENT_W - 20, lineGap: 2 })
    doc.moveDown(0.35)
  })
  doc.moveDown(0.5)
}

// ---- Build document ----
cover()

contentStart()
sectionTitle("1. Project Overview")
body(
  "Technoid IT Solutions is an engineering studio serving forward-thinking companies. This redesign delivers a single, modern, minimalist homepage with a content-first layout, clean lines and ample white space. The visual language is professional and trustworthy, built on a dark navy foundation with a precise cyan accent."
)
body(
  "This report tracks the engagement across four phases. Phase 1 establishes the design system and global layout that every subsequent section inherits."
)

sectionTitle("2. Phase Roadmap")
table(
  ["Phase", "Scope", "Status"],
  phases.map((p) => [`${p.n} — ${p.name}`, p.scope, p.status]),
  [110, 305, 84]
)

contentStart()
sectionTitle("3. Phase 1 — Deliverables")
bullets(deliverables)

sectionTitle("4. Design Tokens — Colour")
body(
  "Semantic tokens are defined as HSL CSS variables. Dark mode uses the class strategy; a light variant is provided for accessibility and preference."
)
table(["Token", "Dark (HSL)", "Light (HSL)"], colors, [170, 165, 164])

contentStart()
sectionTitle("5. Design Tokens — Typography")
body(
  "Two families are loaded with next/font: Space Grotesk for display headings and Inter for body copy. The scale is exposed as Tailwind utilities (text-display … text-caption)."
)
table(["Token", "Family", "Size · Weight · LH"], typeRows, [80, 120, 299])

contentStart()
sectionTitle("6. Layout System")
body(
  "A responsive layout system built on named container widths, a 12-column grid and a section spacing scale. Primitives (Container, Section, Grid) keep every page aligned to the same rhythm."
)
table(["Token", "Value", "Purpose"], layoutRows, [150, 120, 229])

sectionTitle("7. How to Run")
body("Install dependencies, then start the dev server:")
doc.fillColor(NAVY).rect(48, doc.y, CONTENT_W, 58).fill()
doc
  .fillColor(CYAN)
  .font("Courier-Bold")
  .fontSize(10)
  .text("npm install", 64, doc.y + 12, { width: CONTENT_W - 32 })
  .text("npm run dev", 64, doc.y + 30, { width: CONTENT_W - 32 })
doc.y += 74
body("Regenerate this report after each phase with: npm run report")

doc.end()
console.log(`Report written to ${OUT} (${pageNo + 1} pages)`)