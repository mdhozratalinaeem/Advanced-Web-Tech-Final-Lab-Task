"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import axios from "axios"
import type { Product } from "@/types/product"
import ErrorBox from "@/custom_components/ErrorBox"
import { getErrorMessages } from "@/custom_components/getErrorMessages"
import { getProductList } from "@/custom_components/readResponse"
import { primaryLink } from "@/custom_components/linkStyles"

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [errorMsgs, setErrorMsgs] = useState<string[]>([])

  useEffect(() => {
    async function loadData() {
      try {
        const response = await axios.get("http://localhost:4000/products")
        setProducts(getProductList(response.data))
      }
      catch (error) {
        setErrorMsgs(getErrorMessages(error))
      }
      setLoading(false)
    }
    loadData()
  }, [])

  const totalProducts = products.length
  const activeProducts = products.filter((p) => p.isActive == true).length
  const totalStock = products.reduce((sum, p) => sum + Number(p.stock), 0)

  const stats = [
    { label: "Total products", value: totalProducts, color: "border-l-brand" },
    { label: "Active products", value: activeProducts, color: "border-l-green-600" },
    { label: "Total stock", value: totalStock, color: "border-l-stone-700 dark:border-l-stone-400" },
  ]

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-stone-500 dark:text-stone-400">Inventory overview</p>
      <h1 className="mt-1 text-4xl font-bold tracking-tight text-brand sm:text-5xl dark:text-blue-400">Product Inventory Dashboard</h1>
      <p className="mt-3 max-w-2xl text-lg text-stone-600 dark:text-stone-300">Every product, its stock and its status, in one place.</p>

      <ErrorBox messages={errorMsgs}></ErrorBox>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {
          stats.map((s) => (
            <div key={s.label} className={`rounded-2xl border border-l-8 border-stone-200 bg-white p-6 shadow-sm dark:border-stone-700 dark:bg-stone-800 ${s.color}`}>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">{s.label}</p>
              {
                (loading == true)
                  ? (<div className="mt-3 h-9 w-16 animate-pulse rounded bg-stone-200 dark:bg-stone-700"></div>)
                  : (<p className="mt-2 text-4xl font-bold text-stone-900 dark:text-stone-50">{s.value}</p>)
              }
            </div>
          ))
        }
      </div>

      <Link href="/products" className={`${primaryLink} mt-10`}>Browse products →</Link>
    </div>
  );
}