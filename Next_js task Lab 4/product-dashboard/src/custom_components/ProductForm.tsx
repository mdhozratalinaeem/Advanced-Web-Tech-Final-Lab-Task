"use client"

import { useState } from "react"
import type { ProductFormData } from "@/types/product"
import Button from "./Button"
import { hasFieldError, inputClass, labelClass } from "./fieldStyles"

interface productFormProp {
    initialValues: ProductFormData,
    onSubmitForm: (data: ProductFormData) => void,
    buttonText: string,
    errorMessages: string[],
    isSaving: boolean,
}

export default function ProductForm({ initialValues, onSubmitForm, buttonText, errorMessages, isSaving }: productFormProp) {
    const [formData, setFormData] = useState<ProductFormData>(initialValues)

    return (
        <form className="grid grid-cols-1 gap-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:grid-cols-2 dark:border-stone-700 dark:bg-stone-800" onSubmit={(e) => {
            e.preventDefault()
            onSubmitForm(formData)
        }}>
            <div className="sm:col-span-2">
                <label htmlFor="name" className={labelClass}>Name</label>
                <input id="name" type="text" placeholder="e.g. iPhone 15" className={inputClass(hasFieldError(errorMessages, "name"))} value={formData.name} onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value })
                }}></input>
            </div>

            <div className="sm:col-span-2">
                <label htmlFor="description" className={labelClass}>Description (optional)</label>
                <textarea id="description" rows={3} placeholder="Short description" className={inputClass(hasFieldError(errorMessages, "description"))} value={formData.description} onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value })
                }}></textarea>
            </div>

            <div>
                <label htmlFor="price" className={labelClass}>Price</label>
                <input id="price" type="number" step="0.01" placeholder="0.00" className={inputClass(hasFieldError(errorMessages, "price"))} value={formData.price} onChange={(e) => {
                    setFormData({ ...formData, price: e.target.value })
                }}></input>
            </div>

            <div>
                <label htmlFor="stock" className={labelClass}>Stock (optional)</label>
                <input id="stock" type="number" placeholder="0" className={inputClass(hasFieldError(errorMessages, "stock"))} value={formData.stock} onChange={(e) => {
                    setFormData({ ...formData, stock: e.target.value })
                }}></input>
            </div>

            <div className="sm:col-span-2">
                <label htmlFor="category" className={labelClass}>Category</label>
                <input id="category" type="text" placeholder="e.g. Electronics" className={inputClass(hasFieldError(errorMessages, "category"))} value={formData.category} onChange={(e) => {
                    setFormData({ ...formData, category: e.target.value })
                }}></input>
            </div>

            <div className="sm:col-span-2">
                <label htmlFor="isActive" className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-stone-700 dark:text-stone-300">
                    <input id="isActive" type="checkbox" className="h-4 w-4 rounded border-stone-300 accent-blue-700 focus:ring-2 focus:ring-brand" checked={formData.isActive} onChange={(e) => {
                        setFormData({ ...formData, isActive: e.target.checked })
                    }}></input>
                    Active
                </label>
            </div>

            <div className="sm:col-span-2">
                <Button type="submit" disabled={isSaving}>{(isSaving == true) ? ("Saving...") : (buttonText)}</Button>
            </div>
        </form>
    )
}