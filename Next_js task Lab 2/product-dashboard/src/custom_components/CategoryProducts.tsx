"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { ApiResponse, Product } from "@/types/product"
import ProductCard from "./ProductCard"
import ErrorBox from "./ErrorBox"
import { getErrorMessages } from "./getErrorMessages"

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
                const response = await axios.get<ApiResponse<Product[]>>(`http://localhost:4000/products/category/${encodeURIComponent(category)}`)
                setProducts(response.data.data)
            }
            catch (error) {
                setErrorMsgs(getErrorMessages(error))
            }
            setLoading(false)
        }
        loadData()
    }, [category])

    return (
        <div className="myPage">
            <Link href="/products" className="text-stone-500 hover:text-orange-700">← All products</Link>
            <p className="myEyebrow mt-6">Category</p>
            <h1 className="myTitle mb-8">{category}</h1>

            <ErrorBox messages={errorMsgs}></ErrorBox>

            {
                (loading == true) ? (<p>Loading...</p>) :
                    (products.length == 0 && errorMsgs.length == 0) ? (<p>No products in this category</p>) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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