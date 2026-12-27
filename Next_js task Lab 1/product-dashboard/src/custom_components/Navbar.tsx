"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
    const pathname = usePathname()

    return (
        <nav className="myNavbar">
            <Link href="/" className="myBrand">Stock<span>Room</span></Link>
            <Link href="/" className={(pathname == "/") ? ("myNavLink myActiveLink") : ("myNavLink")}>Home</Link>
            <Link href="/products" className={(pathname.startsWith("/products")) ? ("myNavLink myActiveLink") : ("myNavLink")}>Products</Link>
            <Link href="/about" className={(pathname == "/about") ? ("myNavLink myActiveLink") : ("myNavLink")}>About</Link>
            <Link href="/help" className={(pathname == "/help") ? ("myNavLink myActiveLink") : ("myNavLink")}>Help</Link>
        </nav>
    )
}