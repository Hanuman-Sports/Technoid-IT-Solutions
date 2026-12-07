import * as React from "react"
import { cn } from "@/lib/utils"

type ContainerSize = "reading" | "content" | "wide"

const containerSizes: Record<ContainerSize, string> = {
  reading: "max-w-reading",
  content: "max-w-content",
  wide: "max-w-wide",
}

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize
}

export function Container({
  size = "content",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        containerSizes[size],
        className
      )}
      {...props}
    />
  )
}

type SectionSize = "sm" | "md" | "lg"

const sectionSizes: Record<SectionSize, string> = {
  sm: "py-section-sm",
  md: "py-section-md",
  lg: "py-section-lg",
}

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  size?: SectionSize
}

export function Section({
  size = "md",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(sectionSizes[size], className)} {...props}>
      {children}
    </section>
  )
}

export type GridProps = React.HTMLAttributes<HTMLDivElement>

export function Grid({ className, ...props }: GridProps) {
  return (
    <div
      className={cn("grid grid-cols-1 gap-6 lg:grid-cols-page", className)}
      {...props}
    />
  )
}