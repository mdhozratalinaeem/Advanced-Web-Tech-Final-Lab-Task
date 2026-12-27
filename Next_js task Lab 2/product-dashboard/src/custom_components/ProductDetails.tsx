"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { ApiResponse, Product } from "@/types/product"
import PriceStockForm from "./PriceStockForm"
import ErrorBox from "./ErrorBox"
import { getErrorMessages } from "./getErrorMessages"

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
                const response = await axios.get<ApiResponse<Product>>(`http://localhost:4000/products/${id}`)
                setProduct(response.data.data)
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
        return (<div className="myPage"><p>Loading...</p></div>)
    }

    if (product == null) {
        return (
            <div className="myPage">
                <h1 className="myTitle mb-4">Product not found</h1>
                <ErrorBox messages={errorMsgs}></ErrorBox>
                <Link href="/products" className="myButton">Back to products</Link>
            </div>
        )
    }

    return (
        <div className="myPage">
            <Link href="/products" className="text-stone-500 hover:text-orange-700">← Back to products</Link>

            <div className="flex flex-wrap items-end justify-between gap-4 mt-6 mb-8">
                <div>
                    <p className="myEyebrow">{product.category}</p>
                    <h1 className="myTitle">{product.name}</h1>
                    <p className="mt-2 text-3xl font-bold text-orange-700">${Number(product.price).toFixed(2)}</p>
                </div>
                <div className="flex gap-2">
                    <Link href={`/products/${product.id}/edit`} className="myButton">Edit</Link>
                    <button className="myButton" onClick={toggleProduct}>Toggle Active</button>
                </div>
            </div>

            <ErrorBox messages={errorMsgs}></ErrorBox>

            <div className="myPanel grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                <p><span className="myEyebrow block">Id</span>{product.id}</p>
                <p><span className="myEyebrow block">Name</span>{product.name}</p>
                <p className="md:col-span-2"><span className="myEyebrow block">Description</span>{(product.description != null && product.description != "") ? (product.description) : ("No description")}</p>
                <p><span className="myEyebrow block">Price</span>${Number(product.price).toFixed(2)}</p>
                <p><span className="myEyebrow block">Stock</span>{product.stock}</p>
                <p><span className="myEyebrow block">Category</span>{product.category}</p>
                <p><span className="myEyebrow block">Status</span>{(product.isActive == true) ? ("Active") : ("Inactive")}</p>
                <p><span className="myEyebrow block">Created At</span>{new Date(product.createdAt).toLocaleString()}</p>
                <p><span className="myEyebrow block">Updated At</span>{new Date(product.updatedAt).toLocaleString()}</p>
            </div>

            <PriceStockForm key={product.updatedAt} id={product.id} price={product.price} stock={product.stock} onUpdated={() => { setReloadCount(reloadCount + 1) }}></PriceStockForm>
        </div>
    )
}