import Link from "next/link"
import PageHeading from "@/custom_components/PageHeading"

const pages = [
    { href: "/rendering/csr", title: "CSR", text: "The browser loads the products." },
    { href: "/rendering/ssr", title: "SSR", text: "The server loads the products on every request." },
    { href: "/rendering/ssg", title: "SSG", text: "The products are loaded once, during the build." },
]

export default function Rendering() {
    return (
        <div>
            <PageHeading eyebrow="Lab 04" title="Rendering"></PageHeading>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                {
                    pages.map((p) => (
                        <Link key={p.href} href={p.href} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-brand dark:border-stone-700 dark:bg-stone-800 dark:hover:border-blue-400">
                            <h2 className="text-2xl font-bold text-brand dark:text-blue-400">{p.title}</h2>
                            <p className="mt-2 text-stone-600 dark:text-stone-300">{p.text}</p>
                        </Link>
                    ))
                }
            </div>
        </div>
    )
}