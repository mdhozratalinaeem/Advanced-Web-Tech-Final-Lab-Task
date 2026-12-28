import type { ReactNode } from "react"

interface buttonProp {
    children: ReactNode,
    variant?: "primary" | "secondary" | "danger",
    type?: "button" | "submit",
    onClick?: () => void,
    disabled?: boolean,
    className?: string,
    "aria-label"?: string,
    "aria-expanded"?: boolean,
}

export default function Button({ children, variant = "primary", type = "button", onClick, disabled = false, className = "", "aria-label": ariaLabel, "aria-expanded": ariaExpanded }: buttonProp) {
    const base = "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-stone-900 disabled:cursor-not-allowed disabled:opacity-50"

    const variants = {
        primary: "bg-brand text-white hover:bg-brand-dark focus:ring-brand",
        secondary: "border border-stone-300 bg-white text-stone-800 hover:bg-stone-100 focus:ring-stone-400 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700",
        danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    }

    return (
        <button type={type} onClick={onClick} disabled={disabled} aria-label={ariaLabel} aria-expanded={ariaExpanded} className={`${base} ${variants[variant]} ${className}`}>
            {children}
        </button>
    )
}
