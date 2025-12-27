"use client"

import Link from "next/link"
import type { ReactNode } from "react"

interface CustomButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: "primary" | "secondary" | "accent" | "solid"
  className?: string
  type?: "button" | "submit"
  disabled?: boolean
}

export default function CustomButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: CustomButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 font-sans font-medium rounded-md transition-all duration-300 cursor-pointer"

  const variants = {
    primary: "bg-primary text-primary-foreground border border-primary hover:bg-transparent hover:text-primary",
    secondary: "bg-primary text-primary-foreground border border-primary hover:bg-transparent hover:text-primary",
    accent: "bg-primary text-primary-foreground border border-primary hover:bg-transparent hover:text-primary",
    solid: "bg-primary text-primary-foreground border border-primary hover:bg-transparent hover:text-primary",
  }

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""

  const buttonClass = `${baseStyles} ${variants[variant]} ${disabledStyles} ${className}`

  if (href) {
    return (
      <Link href={href} className={buttonClass}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={buttonClass} disabled={disabled}>
      {children}
    </button>
  )
}
