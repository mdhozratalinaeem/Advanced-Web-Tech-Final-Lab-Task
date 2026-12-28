"use client"

import { useState } from "react"
import axios from "axios"
import Button from "./Button"
import ErrorBox from "./ErrorBox"
import { getErrorMessages } from "./getErrorMessages"
import { hasFieldError, inputClass, labelClass } from "./fieldStyles"

interface priceStockFormProp {
    id: number,
    price: number | string,
    stock: number,
    onUpdated: () => void,
}

export default function PriceStockForm({ id, price, stock, onUpdated }: priceStockFormProp) {
    const [newPrice, setNewPrice] = useState<string>(String(price))
    const [newStock, setNewStock] = useState<string>(String(stock))
    const [errorMsgs, setErrorMsgs] = useState<string[]>([])
    const [successMsg, setSuccessMsg] = useState<string>("")
    const [isSaving, setIsSaving] = useState<boolean>(false)

    const updateData = async () => {
        setErrorMsgs([])
        setSuccessMsg("")
        setIsSaving(true)
        try {
            await axios.patch(`http://localhost:4000/products/${id}`, {
                price: Number(newPrice),
                stock: Number(newStock),
            })
            setSuccessMsg("Price and stock updated")
            onUpdated()
        }
        catch (error) {
            setErrorMsgs(getErrorMessages(error))
        }
        setIsSaving(false)
    }

    return (
        <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-700 dark:bg-stone-800">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-brand dark:text-blue-400">Update price and stock</h2>
            <form className="grid grid-cols-1 items-end gap-4 sm:grid-cols-3" onSubmit={(e) => {
                e.preventDefault()
                updateData()
            }}>
                <div>
                    <label htmlFor="newPrice" className={labelClass}>Price</label>
                    <input id="newPrice" type="number" step="0.01" className={inputClass(hasFieldError(errorMsgs, "price"))} value={newPrice} onChange={(e) => { setNewPrice(e.target.value) }}></input>
                </div>
                <div>
                    <label htmlFor="newStock" className={labelClass}>Stock</label>
                    <input id="newStock" type="number" className={inputClass(hasFieldError(errorMsgs, "stock"))} value={newStock} onChange={(e) => { setNewStock(e.target.value) }}></input>
                </div>
                <Button type="submit" disabled={isSaving}>{(isSaving == true) ? ("Updating...") : ("Update")}</Button>
            </form>
            <ErrorBox messages={errorMsgs}></ErrorBox>
            {
                (successMsg.length > 0) ? (<p className="mt-4 text-sm font-semibold text-green-700 dark:text-green-400">✓ {successMsg}</p>) : (<></>)
            }
        </div>
    )
}