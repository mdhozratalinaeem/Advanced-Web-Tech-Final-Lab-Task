"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product } from "@/types/product"
import ErrorBox from "@/custom_components/ErrorBox"
import PageHeading from "@/custom_components/PageHeading"
import ProductNames from "@/custom_components/ProductNames"
import { getErrorMessages } from "@/custom_components/getErrorMessages"
import { getProductList } from "@/custom_components/readResponse"
import { backLink } from "@/custom_components/linkStyles"

export default function CSR() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsgs, setErrorMsgs] = useState<string[]>([])
    const [time, setTime] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get("http://localhost:4000/products")
                setProducts(getProductList(response.data))
                setTime(new Date().toLocaleTimeString())
            }
            catch (error) {
                setErrorMsgs(getErrorMessages(error))
            }
            setLoading(false)
        }
        loadData()
    }, [])

    return (
        <div>
            <Link href="/rendering" className={backLink}>← Back to Rendering</Link>
            <div className="mb-6 mt-4">
                <PageHeading eyebrow="Client-Side Rendering" title="CSR"></PageHeading>
            </div>

            <ErrorBox messages={errorMsgs}></ErrorBox>

            {
                (loading == true) ? (<p>Loading...</p>) :
                    (errorMsgs.length == 0) ? (
                        <>
                            <p className="mb-6">The browser got the data at: <b>{time}</b></p>
                            <ProductNames products={products}></ProductNames>
                        </>
                    ) : (<></>)
            }
        </div>
    )
}