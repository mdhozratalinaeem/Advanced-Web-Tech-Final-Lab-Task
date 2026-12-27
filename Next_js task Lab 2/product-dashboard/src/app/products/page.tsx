"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { ApiResponse, Product } from "@/types/product"
import ProductCard from "@/custom_components/ProductCard"
import ErrorBox from "@/custom_components/ErrorBox"
import { getErrorMessages } from "@/custom_components/getErrorMessages"

export default function Products() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsgs, setErrorMsgs] = useState<string[]>([])
    const [keyword, setKeyword] = useState<string>("")

    // newest product first
    function sortNewestFirst(list: Product[]) {
        return [...list].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }

    const loadAllProducts = async () => {
        setLoading(true)
        setErrorMsgs([])
        try {
            const response = await axios.get<ApiResponse<Product[]>>("http://localhost:4000/products")
            setProducts(sortNewestFirst(response.data.data))
        }
        catch (error) {
            setErrorMsgs(getErrorMessages(error))
        }
        setLoading(false)
    }

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get<ApiResponse<Product[]>>("http://localhost:4000/products")
                setProducts(sortNewestFirst(response.data.data))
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
            const response = await axios.get<ApiResponse<Product[]>>("http://localhost:4000/products/search", {
                params: { keyword: keyword.trim() }
            })
            setProducts(sortNewestFirst(response.data.data))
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
        <div className="myPage">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                    <p className="myEyebrow">Catalogue</p>
                    <h1 className="myTitle">Products</h1>
                </div>
                <Link href="/products/new" className="myButton">+ Add Product</Link>
            </div>

            <form className="flex gap-3 mb-4" onSubmit={(e) => {
                e.preventDefault()
                searchProducts()
            }}>
                <input className="mySearch" type="text" placeholder="Search products by name..." value={keyword} onChange={(e) => { setKeyword(e.target.value) }}></input>
                <button type="submit" className="myButton">Search</button>
            </form>

            <div className="flex flex-wrap gap-2 mb-8">
                {
                    categories.map((c, index) => (
                        <Link key={index} href={`/products/category/${encodeURIComponent(c)}`} className="myChip">{c}</Link>
                    ))
                }
            </div>

            <ErrorBox messages={errorMsgs}></ErrorBox>

            {
                (loading == true) ? (<p>Loading...</p>) :
                    (products.length == 0 && errorMsgs.length == 0) ? (<p>No products yet</p>) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {
                                products.map((p) => (
                                    <div key={p.id} className="flex flex-col gap-2">
                                        <ProductCard product={p}></ProductCard>
                                        <div className="flex gap-2">
                                            <button className="mySmallButton" onClick={() => { toggleProduct(p.id) }}>Toggle Active</button>
                                            <button className="mySmallButton myDanger" onClick={() => { deleteProduct(p.id) }}>Delete</button>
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