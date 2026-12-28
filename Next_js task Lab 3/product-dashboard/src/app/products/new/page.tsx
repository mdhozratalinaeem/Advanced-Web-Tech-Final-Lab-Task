"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import type { ProductFormData } from "@/types/product"
import ProductForm from "@/custom_components/ProductForm"
import ErrorBox from "@/custom_components/ErrorBox"
import PageHeading from "@/custom_components/PageHeading"
import { getErrorMessages } from "@/custom_components/getErrorMessages"
import { backLink } from "@/custom_components/linkStyles"

export default function NewProduct() {
    const router = useRouter()
    const [errorMsgs, setErrorMsgs] = useState<string[]>([])
    const [isSaving, setIsSaving] = useState<boolean>(false)

    const emptyForm: ProductFormData = {
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        isActive: true,
    }

    const createProduct = async (data: ProductFormData) => {
        setErrorMsgs([])
        setIsSaving(true)

        const body: { [key: string]: string | number | boolean } = {
            name: data.name,
            price: Number(data.price),
            category: data.category,
            isActive: data.isActive,
        }
        if (data.description.trim().length > 0) {
            body.description = data.description
        }
        if (data.stock.trim().length > 0) {
            body.stock = Number(data.stock)
        }

        try {
            await axios.post("http://localhost:4000/products", body)
            router.push("/products")
        }
        catch (error) {
            setErrorMsgs(getErrorMessages(error))
            setIsSaving(false)
        }
    }

    return (
        <div className="mx-auto max-w-2xl">
            <Link href="/products" className={backLink}>← Back to products</Link>
            <div className="mb-6 mt-4">
                <PageHeading eyebrow="New" title="Add Product"></PageHeading>
            </div>
            <ErrorBox messages={errorMsgs}></ErrorBox>
            <ProductForm initialValues={emptyForm} onSubmitForm={createProduct} buttonText="Add Product" errorMessages={errorMsgs} isSaving={isSaving}></ProductForm>
        </div>
    )
}