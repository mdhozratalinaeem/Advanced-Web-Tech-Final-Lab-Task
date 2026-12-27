"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import type { ProductFormData } from "@/types/product"
import ProductForm from "@/custom_components/ProductForm"
import ErrorBox from "@/custom_components/ErrorBox"
import { getErrorMessages } from "@/custom_components/getErrorMessages"

export default function NewProduct() {
    const router = useRouter()
    const [errorMsgs, setErrorMsgs] = useState<string[]>([])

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
        }
    }

    return (
        <div className="myPage">
            <p className="myEyebrow">New</p>
            <h1 className="myTitle mb-6">Add Product</h1>
            <ErrorBox messages={errorMsgs}></ErrorBox>
            <ProductForm initialValues={emptyForm} onSubmitForm={createProduct} buttonText="Add Product"></ProductForm>
        </div>
    )
}