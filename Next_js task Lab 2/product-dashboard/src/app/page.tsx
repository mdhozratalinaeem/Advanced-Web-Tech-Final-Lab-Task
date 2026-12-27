"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { ApiResponse, Product } from "@/types/product"
import ErrorBox from "@/custom_components/ErrorBox"
import { getErrorMessages } from "@/custom_components/getErrorMessages"

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [errorMsgs, setErrorMsgs] = useState<string[]>([])

  useEffect(() => {
    async function loadData() {
      try {
        const response = await axios.get<ApiResponse<Product[]>>("http://localhost:4000/products")
        const productData: unknown = response.data?.data
        if (!Array.isArray(productData)) {
          setProducts([])
          setErrorMsgs(["The server returned an invalid product list. Please try again."])
          return
        }
        setProducts(productData as Product[])
      }
      catch (error) {
        setErrorMsgs(getErrorMessages(error))
      }
      finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const totalProducts = products.length
  const activeProducts = products.filter((p) => p.isActive == true).length
  const totalStock = products.reduce((sum, p) => sum + Number(p.stock), 0)

  return (
    <div className="myPage">
      <p className="myEyebrow">Inventory overview</p>
      <h1 className="myTitle">Product Inventory Dashboard</h1>
      <p className="mt-3 mb-10 text-lg text-stone-500">Every product, its stock and its status, in one place.</p>

      <ErrorBox messages={errorMsgs}></ErrorBox>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="myPanel myStatAccent">
          <p className="myEyebrow">Total products</p>
          <p className="myTitle mt-2">{(loading == true) ? ("...") : (totalProducts)}</p>
        </div>
        <div className="myPanel myStatOk">
          <p className="myEyebrow">Active products</p>
          <p className="myTitle mt-2">{(loading == true) ? ("...") : (activeProducts)}</p>
        </div>
        <div className="myPanel myStatInk">
          <p className="myEyebrow">Total stock</p>
          <p className="myTitle mt-2">{(loading == true) ? ("...") : (totalStock)}</p>
        </div>
      </div>

      <Link href="/products" className="myButton mt-10">Browse products →</Link>
    </div>
  );
}
