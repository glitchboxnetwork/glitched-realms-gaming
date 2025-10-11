'use client'

import { motion, useInView, Variant } from "framer-motion"
import { createElement, RefObject, useMemo } from "react"
import { cn } from "@/lib/utils"

interface TimelineContentProps {
  children: React.ReactNode
  animationNum: number
  timelineRef: RefObject<HTMLElement>
  customVariants?: {
    visible: (i: number) => Variant
    hidden: Variant
  }
  as?: keyof JSX.IntrinsicElements
  className?: string
  href?: string
  target?: string
  rel?: string
  onClick?: () => void
}

export function TimelineContent({
  children,
  animationNum,
  timelineRef,
  customVariants,
  as = "div",
  className,
  ...props
}: TimelineContentProps) {
  const isInView = useInView(timelineRef, { once: true, margin: "-100px" })

  const defaultVariants = useMemo(
    () => ({
      visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
          delay: i * 0.2,
          duration: 0.5,
        },
      }),
      hidden: {
        opacity: 0,
        y: 20,
      },
    }),
    []
  )

  const variants = customVariants || defaultVariants

  return createElement(
    motion[as as keyof typeof motion] as any,
    {
      custom: animationNum,
      initial: "hidden",
      animate: isInView ? "visible" : "hidden",
      variants,
      className: cn(className),
      ...props,
    },
    children
  )
}
