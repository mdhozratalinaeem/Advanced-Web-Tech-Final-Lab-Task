import Link from "next/link"
import { primaryLink } from "@/custom_components/linkStyles"

export default function NotFound() {
    return (
        <div className="py-16 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-brand dark:text-blue-400">Error 404</p>
            <h1 className="mt-2 text-4xl font-bold text-stone-900 dark:text-stone-50">Not Found</h1>
            <p className="mt-3 text-stone-500 dark:text-stone-400"> Your Request Resource is Not Found</p>
            <Link href="/products" className={`${primaryLink} mt-8`}>Back to products</Link>
        </div>
    )
}