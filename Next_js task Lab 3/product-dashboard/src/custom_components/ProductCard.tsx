import Link from "next/link"
import type { Product } from "@/types/product"
import { primaryLink } from "./linkStyles"

interface productCardProp {
    product: Product,
}

export default function ProductCard({ product }: productCardProp) {
    return (
        <div className={`flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-stone-700 dark:bg-stone-800 ${(product.isActive == true) ? ("") : ("opacity-60")}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">{product.category}</span>
                <div className="flex gap-1.5">
                    {
                        (product.stock < 10) ? (<span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-900/50 dark:text-red-300">Low stock</span>) : (<></>)
                    }
                    {
                        (product.isActive == true)
                            ? (<span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700 dark:bg-green-900/50 dark:text-green-300">Active</span>)
                            : (<span className="rounded-full bg-stone-200 px-2.5 py-0.5 text-xs font-semibold text-stone-600 dark:bg-stone-700 dark:text-stone-300">Inactive</span>)
                    }
                </div>
            </div>

            <h2 className="mt-3 text-xl font-bold text-stone-900 dark:text-stone-50">{product.name}</h2>

            {
                (product.description != null && product.description != "")
                    ? (<p className="mt-1 flex-grow text-sm text-stone-600 dark:text-stone-300">{product.description}</p>)
                    : (<p className="mt-1 flex-grow text-sm italic text-stone-400 dark:text-stone-500">No description</p>)
            }

            <div className="mt-4 flex items-end justify-between border-t border-dashed border-stone-200 pt-3 dark:border-stone-700">
                <span className="text-2xl font-bold text-stone-900 dark:text-stone-50">${Number(product.price).toFixed(2)}</span>
                <span className="text-sm text-stone-500 dark:text-stone-400">Stock: {product.stock}</span>
            </div>

            <Link href={`/products/${product.id}`} className={`${primaryLink} mt-4 w-full`}>View details →</Link>
        </div>
    )
}