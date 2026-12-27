"use client"

import { useState } from "react"
import type { ProductFormData } from "@/types/product"

interface productFormProp {
    initialValues: ProductFormData,
    onSubmitForm: (data: ProductFormData) => void,
    buttonText: string,
}

export default function ProductForm({ initialValues, onSubmitForm, buttonText }: productFormProp) {
    const [formData, setFormData] = useState<ProductFormData>(initialValues)

    return (
        <form className="myPanel myForm" onSubmit={(e) => {
            e.preventDefault()
            onSubmitForm(formData)
        }}>
            <label>Name</label>
            <input type="text" value={formData.name} onChange={(e) => {
                setFormData({ ...formData, name: e.target.value })
            }}></input>

            <label>Description (optional)</label>
            <textarea value={formData.description} onChange={(e) => {
                setFormData({ ...formData, description: e.target.value })
            }}></textarea>

            <label>Price</label>
            <input type="number" step="0.01" value={formData.price} onChange={(e) => {
                setFormData({ ...formData, price: e.target.value })
            }}></input>

            <label>Stock (optional)</label>
            <input type="number" value={formData.stock} onChange={(e) => {
                setFormData({ ...formData, stock: e.target.value })
            }}></input>

            <label>Category</label>
            <input type="text" value={formData.category} onChange={(e) => {
                setFormData({ ...formData, category: e.target.value })
            }}></input>

            <label className="myCheckbox">
                <input type="checkbox" checked={formData.isActive} onChange={(e) => {
                    setFormData({ ...formData, isActive: e.target.checked })
                }}></input>
                Active
            </label>

            <button type="submit" className="myButton mt-4">{buttonText}</button>
        </form>
    )
}