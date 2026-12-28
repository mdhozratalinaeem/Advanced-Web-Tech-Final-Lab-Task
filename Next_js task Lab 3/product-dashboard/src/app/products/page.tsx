"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import Button from "@/custom_components/Button"
import ErrorBox from "@/custom_components/ErrorBox"
import SkeletonGrid from "@/custom_components/SkeletonGrid"
import PageHeading from "@/custom_components/PageHeading"
import { getErrorMessages } from "@/custom_components/getErrorMessages"
import { getProductList } from "@/custom_components/readResponse"
import { primaryLink } from "@/custom_components/linkStyles"
import { inputClass } from "@/custom_components/fieldStyles"

export default function Products() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsgs, setErrorMsgs] = useState<string[]>([])
    const [keyword, setKeyword] = useState<string>("")

    function sortNewestFirst(list: Product[]) {
        return [...list].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }

    const loadAllProducts = async () => {
        setLoading(true)
        setErrorMsgs([])
        try {
            const response = await axios.get("http://localhost:4000/products")
            setProducts(sortNewestFirst(getProductList(response.data)))
        }
        catch (error) {
            setErrorMsgs(getErrorMessages(error))
        }
        setLoading(false)
    }

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get("http://localhost:4000/products")
                setProducts(sortNewestFirst(getProductList(response.data)))
            }
            catch (error) {
                setErrorMsgs(getErrorMessages(error))
            }
            setLoading(false)
        }
        loadData()
    }, [])

    const searchProducts = async () => {
        if (keyword.trim().length == 0) {
            loadAllProducts()
            return
        }
        setLoading(true)
        setErrorMsgs([])
        try {
            const response = await axios.get("http://localhost:4000/products/search", {
                params: { keyword: keyword.trim() }
            })
            setProducts(sortNewestFirst(getProductList(response.data)))
        }
        catch (error) {
            setErrorMsgs(getErrorMessages(error))
        }
        setLoading(false)
    }

    const toggleProduct = async (id: number) => {
        setErrorMsgs([])
        try {
            await axios.patch(`http://localhost:4000/products/${id}/toggle`)
            setProducts(products.map((p) => (p.id == id) ? ({ ...p, isActive: !p.isActive }) : (p)))
        }
        catch (error) {
            setErrorMsgs(getErrorMessages(error))
        }
    }

    const deleteProduct = async (id: number) => {
        if (confirm("Are you sure you want to delete this product?") == false) {
            return
        }
        setErrorMsgs([])
        try {
            await axios.delete(`http://localhost:4000/products/${id}`)
            setProducts(products.filter((p) => p.id != id))
        }
        catch (error) {
            setErrorMsgs(getErrorMessages(error))
        }
    }

    const categories = products.map((p) => p.category).filter((c, index, arr) => arr.indexOf(c) == index)

    return (
        <div>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <PageHeading eyebrow="Catalogue" title="Products"></PageHeading>
                <Link href="/products/new" className={primaryLink}>+ Add Product</Link>
            </div>

            <form className="mb-4 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => {
                e.preventDefault()
                searchProducts()
            }}>
                <label htmlFor="search" className="sr-only">Search products</label>
                <input id="search" className={`${inputClass(false)} sm:max-w-md`} type="text" placeholder="Search products by name..." value={keyword} onChange={(e) => { setKeyword(e.target.value) }}></input>
                <Button type="submit">Search</Button>
            </form>

            <div className="mb-8 flex flex-wrap gap-2">
                {
                    categories.map((c, index) => (
                        <Link key={index} href={`/products/category/${encodeURIComponent(c)}`} className="rounded-full border border-stone-300 bg-white px-3 py-1 text-sm text-stone-700 transition hover:border-brand hover:text-brand dark:border-stone-600 dark:bg-stone-800 dark:text-stone-200 dark:hover:border-blue-400 dark:hover:text-blue-400">{c}</Link>
                    ))
                }
            </div>

            <ErrorBox messages={errorMsgs}></ErrorBox>

            {
                (loading == true) ? (<SkeletonGrid></SkeletonGrid>) :
                    (products.length == 0 && errorMsgs.length == 0) ? (<p className="py-12 text-center text-stone-500 dark:text-stone-400">No products yet</p>) : (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {
                                products.map((p) => (
                                    <div key={p.id} className="flex flex-col gap-2">
                                        <ProductCard product={p}></ProductCard>
                                        <div className="grid grid-cols-2 gap-2">
                                            <Button variant="secondary" onClick={() => { toggleProduct(p.id) }}>Toggle Active</Button>
                                            <Button variant="danger" onClick={() => { deleteProduct(p.id) }}>Delete</Button>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    )
            }
        </div>
    )
}