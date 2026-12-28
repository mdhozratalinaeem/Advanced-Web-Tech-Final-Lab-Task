"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product } from "@/types/product"
import ProductCard from "./ProductCard"
import ErrorBox from "./ErrorBox"
import SkeletonGrid from "./SkeletonGrid"
import PageHeading from "./PageHeading"
import { getErrorMessages } from "./getErrorMessages"
import { getProductList } from "./readResponse"
import { backLink } from "./linkStyles"

interface categoryProductsProp {
    category: string,
}

export default function CategoryProducts({ category }: categoryProductsProp) {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsgs, setErrorMsgs] = useState<string[]>([])

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get(`http://localhost:4000/products/category/${encodeURIComponent(category)}`)
                setProducts(getProductList(response.data))
            }
            catch (error) {
                setErrorMsgs(getErrorMessages(error))
            }
            setLoading(false)
        }
        loadData()
    }, [category])

    return (
        <div>
            <Link href="/products" className={backLink}>← All products</Link>
            <div className="mb-8 mt-4">
                <PageHeading eyebrow="Category" title={category}></PageHeading>
            </div>

            <ErrorBox messages={errorMsgs}></ErrorBox>

            {
                (loading == true) ? (<SkeletonGrid></SkeletonGrid>) :
                    (products.length == 0 && errorMsgs.length == 0) ? (<p className="py-12 text-center text-stone-500 dark:text-stone-400">No products in this category</p>) : (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {
                                products.map((p) => (
                                    <ProductCard key={p.id} product={p}></ProductCard>
                                ))
                            }
                        </div>
                    )
            }
        </div>
    )
}