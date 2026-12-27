"use client"

import { useState } from "react"
import axios from "axios"
import ErrorBox from "./ErrorBox"
import { getErrorMessages } from "./getErrorMessages"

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

    const updateData = async () => {
        setErrorMsgs([])
        setSuccessMsg("")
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
    }

    return (
        <div className="myPanel mt-6">
            <h2 className="myEyebrow mb-3">Update price and stock</h2>
            <form className="flex flex-wrap items-end gap-4" onSubmit={(e) => {
                e.preventDefault()
                updateData()
            }}>
                <div className="myForm">
                    <label>Price</label>
                    <input type="number" step="0.01" value={newPrice} onChange={(e) => { setNewPrice(e.target.value) }}></input>
                </div>
                <div className="myForm">
                    <label>Stock</label>
                    <input type="number" value={newStock} onChange={(e) => { setNewStock(e.target.value) }}></input>
                </div>
                <button type="submit" className="myButton">Update</button>
            </form>
            <ErrorBox messages={errorMsgs}></ErrorBox>
            {
                (successMsg.length > 0) ? (<p className="mySuccess">{successMsg}</p>) : (<></>)
            }
        </div>
    )
}