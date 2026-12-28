import Link from "next/link"
import { connection } from "next/server"
import axios from "axios"
import type { Product } from "@/types/product"
import ErrorBox from "@/custom_components/ErrorBox"
import PageHeading from "@/custom_components/PageHeading"
import ProductNames from "@/custom_components/ProductNames"
import RenderInfo from "@/custom_components/RenderInfo"
import { getErrorMessages } from "@/custom_components/getErrorMessages"
import { getProductList } from "@/custom_components/readResponse"
import { backLink } from "@/custom_components/linkStyles"

export const instant = false;

export default async function SSR() {
    await connection()

    let products: Product[] = []
    let errorMsgs: string[] = []

    try {
        const response = await axios.get("http://localhost:4000/products")
        products = getProductList(response.data)
    }
    catch (error) {
        errorMsgs = getErrorMessages(error)
    }

    return (
        <div>
            <Link href="/rendering" className={backLink}>← Back to Rendering</Link>
            <div className="mb-6 mt-4">
                <PageHeading eyebrow="Server-Side Rendering" title="SSR"></PageHeading>
            </div>

            <RenderInfo label="The server made this page at"></RenderInfo>
            <ErrorBox messages={errorMsgs}></ErrorBox>
            <ProductNames products={products}></ProductNames>
        </div>
    )
}