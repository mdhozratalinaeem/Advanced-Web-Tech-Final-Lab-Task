"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import type { ProductFormData } from "@/types/product"
import ProductForm from "./ProductForm"
import ErrorBox from "./ErrorBox"
import PageHeading from "./PageHeading"
import { getErrorMessages } from "./getErrorMessages"
import { getOneProduct } from "./readResponse"
import { backLink } from "./linkStyles"

interface editProductProp {
    id: string,
}

export default function EditProduct({ id }: editProductProp) {
    const router = useRouter()
    const [startValues, setStartValues] = useState<ProductFormData | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsgs, setErrorMsgs] = useState<string[]>([])
    const [isSaving, setIsSaving] = useState<boolean>(false)

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get(`http://localhost:4000/products/${id}`)
                const p = getOneProduct(response.data)
                if (p == null) {
                    setErrorMsgs(["Product not found"])
                    setLoading(false)
                    return
                }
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
        setIsSaving(true)
        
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
            setIsSaving(false)
        }
    }

    return (
        <div className="mx-auto max-w-2xl">
            <Link href={`/products/${id}`} className={backLink}>← Back to details</Link>
            <div className="mb-6 mt-4">
                <PageHeading eyebrow="Edit" title="Edit Product"></PageHeading>
            </div>

            <ErrorBox messages={errorMsgs}></ErrorBox>

            {
                (loading == true) ? (<div className="h-96 animate-pulse rounded-2xl bg-stone-200 dark:bg-stone-800"></div>) :
                    (startValues != null) ? (
                        <ProductForm initialValues={startValues} onSubmitForm={replaceProduct} buttonText="Save Changes" errorMessages={errorMsgs} isSaving={isSaving}></ProductForm>
                    ) : (<></>)
            }
        </div>
    )
}