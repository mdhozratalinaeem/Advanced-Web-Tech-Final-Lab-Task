"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product } from "@/types/product"
import PriceStockForm from "./PriceStockForm"
import Button from "./Button"
import ErrorBox from "./ErrorBox"
import { getErrorMessages } from "./getErrorMessages"
import { getOneProduct } from "./readResponse"
import { backLink, primaryLink, secondaryLink } from "./linkStyles"

interface productDetailsProp {
    id: string,
}

export default function ProductDetails({ id }: productDetailsProp) {
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsgs, setErrorMsgs] = useState<string[]>([])
    const [reloadCount, setReloadCount] = useState<number>(0)

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get(`http://localhost:4000/products/${id}`)
                setProduct(getOneProduct(response.data))
            }
            catch (error) {
                setErrorMsgs(getErrorMessages(error))
            }
            setLoading(false)
        }
        loadData()
    }, [id, reloadCount])

    const toggleProduct = async () => {
        if (product == null) return
        setErrorMsgs([])
        try {
            await axios.patch(`http://localhost:4000/products/${product.id}/toggle`)
            setProduct({ ...product, isActive: !product.isActive })
        }
        catch (error) {
            setErrorMsgs(getErrorMessages(error))
        }
    }

    if (loading == true) {
        return (
            <div className="animate-pulse">
                <div className="h-4 w-32 rounded bg-stone-200 dark:bg-stone-700"></div>
                <div className="mt-6 h-9 w-2/3 rounded bg-stone-200 dark:bg-stone-700"></div>
                <div className="mt-8 h-64 rounded-2xl bg-stone-200 dark:bg-stone-800"></div>
            </div>
        )
    }

    if (product == null) {
        return (
            <div className="py-12 text-center">
                <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-50">Product not found</h1>
                <div className="mx-auto max-w-md text-left">
                    <ErrorBox messages={errorMsgs}></ErrorBox>
                </div>
                <Link href="/products" className={primaryLink}>Back to products</Link>
            </div>
        )
    }

    const fields = [
        { label: "Id", value: String(product.id) },
        { label: "Name", value: product.name },
        { label: "Price", value: `$${Number(product.price).toFixed(2)}` },
        { label: "Stock", value: String(product.stock) },
        { label: "Category", value: product.category },
        { label: "Status", value: (product.isActive == true) ? ("Active") : ("Inactive") },
        { label: "Created At", value: new Date(product.createdAt).toLocaleString() },
        { label: "Updated At", value: new Date(product.updatedAt).toLocaleString() },
    ]

    return (
        <div>
            <Link href="/products" className={backLink}>← Back to products</Link>

            <div className="mb-8 mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brand dark:text-blue-400">{product.category}</p>
                    <h1 className="mt-1 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">{product.name}</h1>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="text-3xl font-bold text-brand dark:text-blue-400">${Number(product.price).toFixed(2)}</span>
                        {
                            (product.isActive == true)
                                ? (<span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700 dark:bg-green-900/50 dark:text-green-300">Active</span>)
                                : (<span className="rounded-full bg-stone-200 px-2.5 py-0.5 text-xs font-semibold text-stone-600 dark:bg-stone-700 dark:text-stone-300">Inactive</span>)
                        }
                        {
                            (product.stock < 10) ? (<span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-900/50 dark:text-red-300">Low stock</span>) : (<></>)
                        }
                    </div>
                </div>
                <div className="flex gap-2">
                    <Link href={`/products/${product.id}/edit`} className={secondaryLink}>Edit</Link>
                    <Button onClick={toggleProduct}>Toggle Active</Button>
                </div>
            </div>

            <ErrorBox messages={errorMsgs}></ErrorBox>

            <div className="grid grid-cols-1 gap-x-10 gap-y-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:grid-cols-2 dark:border-stone-700 dark:bg-stone-800">
                <div className="sm:col-span-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">Description</p>
                    <p className="mt-1">{(product.description != null && product.description != "") ? (product.description) : ("No description")}</p>
                </div>
                {
                    fields.map((f) => (
                        <div key={f.label}>
                            <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">{f.label}</p>
                            <p className="mt-1">{f.value}</p>
                        </div>
                    ))
                }
            </div>

            <PriceStockForm key={product.updatedAt} id={product.id} price={product.price} stock={product.stock} onUpdated={() => { setReloadCount(reloadCount + 1) }}></PriceStockForm>
        </div>
    )
}