"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import type { ApiResponse, Product, ProductFormData } from "@/types/product"
import ProductForm from "./ProductForm"
import ErrorBox from "./ErrorBox"
import { getErrorMessages } from "./getErrorMessages"

interface editProductProp {
    id: string,
}

export default function EditProduct({ id }: editProductProp) {
    const router = useRouter()
    const [startValues, setStartValues] = useState<ProductFormData | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsgs, setErrorMsgs] = useState<string[]>([])

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get<ApiResponse<Product>>(`http://localhost:4000/products/${id}`)
                const p = response.data.data
                setStartValues({
                    name: p.name,
                    description: (p.description != null) ? (p.description) : (""),
                    price: String(p.price),
                    stock: String(p.stock),
                    category: p.category,
                    isActive: p.isActive,
                })
            }
            catch (error) {
                setErrorMsgs(getErrorMessages(error))
            }
            setLoading(false)
        }
        loadData()
    }, [id])

    const replaceProduct = async (data: ProductFormData) => {
        setErrorMsgs([])

        const body = {
            name: data.name,
            description: (data.description.trim().length > 0) ? (data.description) : (null),
            price: Number(data.price),
            stock: Number(data.stock),
            category: data.category,
            isActive: data.isActive,
        }

        try {
            await axios.put(`http://localhost:4000/products/${id}`, body)
            router.push(`/products/${id}`)
        }
        catch (error) {
            setErrorMsgs(getErrorMessages(error))
        }
    }

    return (
        <div className="myPage">
            <Link href={`/products/${id}`} className="text-stone-500 hover:text-orange-700">← Back to details</Link>
            <p className="myEyebrow mt-6">Edit</p>
            <h1 className="myTitle mb-6">Edit Product</h1>

            <ErrorBox messages={errorMsgs}></ErrorBox>

            {
                (loading == true) ? (<p>Loading...</p>) :
                    (startValues != null) ? (
                        <ProductForm initialValues={startValues} onSubmitForm={replaceProduct} buttonText="Save Changes"></ProductForm>
                    ) : (<></>)
            }
        </div>
    )
}