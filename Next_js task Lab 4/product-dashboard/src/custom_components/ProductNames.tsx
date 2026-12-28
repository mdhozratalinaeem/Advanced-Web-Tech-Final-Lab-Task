import type { Product } from "@/types/product"

interface productNamesProp {
    products: Product[],
}

export default function ProductNames({ products }: productNamesProp) {
    return (
        <ul className="space-y-2 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-700 dark:bg-stone-800">
            {
                products.map((p) => (
                    <li key={p.id}>{p.name}</li>
                ))
            }
        </ul>
    )
}