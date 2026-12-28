"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Button from "./Button"
import ThemeToggle from "./ThemeToggle"

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/rendering", label: "Rendering" },
    { href: "/about", label: "About" },
    { href: "/help", label: "Help" },
]

export default function Navbar() {
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState<boolean>(false)

    function isActive(href: string) {
        return (href == "/") ? (pathname == "/") : (pathname.startsWith(href))
    }

    function linkClass(href: string) {
        return (isActive(href) == true)
            ? ("rounded-full bg-brand px-4 py-2 font-semibold text-white transition hover:bg-brand-dark")
            : ("rounded-full px-4 py-2 text-stone-300 transition hover:bg-stone-800 hover:text-white")
    }

    return (
        <nav className="bg-stone-900 text-white shadow-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
                <Link href="/" className="text-xl font-bold tracking-tight">
                    Stock<span className="text-blue-400">Room</span>
                </Link>

                <div className="flex items-center gap-2">
                    <div className="hidden items-center gap-1 md:flex">
                        {
                            navLinks.map((link) => (
                                <Link key={link.href} href={link.href} className={linkClass(link.href)}>{link.label}</Link>
                            ))
                        }
                    </div>

                    <ThemeToggle></ThemeToggle>

                    <Button variant="secondary" className="px-3 md:hidden" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => { setMenuOpen(!menuOpen) }}>
                        {(menuOpen == true) ? ("✕") : ("☰")}
                    </Button>
                </div>
            </div>

            {
                (menuOpen == true) ? (
                    <div className="flex flex-col gap-1 border-t border-stone-700 px-4 pb-4 pt-2 md:hidden">
                        {
                            navLinks.map((link) => (
                                <Link key={link.href} href={link.href} className={linkClass(link.href)} onClick={() => { setMenuOpen(false) }}>{link.label}</Link>
                            ))
                        }
                    </div>
                ) : (<></>)
            }
        </nav>
    )
}
