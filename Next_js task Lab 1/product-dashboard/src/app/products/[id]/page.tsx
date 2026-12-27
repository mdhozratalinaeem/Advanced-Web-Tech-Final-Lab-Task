import Link from "next/link"
import { notFound } from "next/navigation"
import { productArr } from "@/data/products"

export const instant = false;

export default async function ProductDetails({ params }: {
    params: Promise<{
        id: string,
    }>
}) {
    const { id } = await params
    const product = productArr.find((p) => p.id == Number(id))

    if (product == undefined) {
        notFound()
    }

    return (
        <div className="myPage">
            <Link href="/products" className="text-stone-500 hover:text-orange-700">← Back to products</Link>

            <p className="myEyebrow mt-6">{product.category}</p>
            <h1 className="myTitle">{product.name}</h1>
            <p className="mt-2 mb-8 text-3xl font-bold text-orange-700">${product.price}</p>

            <div className="myPanel grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                <p><span className="myEyebrow block">Id</span>{product.id}</p>
                <p><span className="myEyebrow block">Name</span>{product.name}</p>
                <p className="md:col-span-2"><span className="myEyebrow block">Description</span>{(product.description != null) ? (product.description) : ("No description")}</p>
                <p><span className="myEyebrow block">Price</span>${product.price}</p>
                <p><span className="myEyebrow block">Stock</span>{product.stock}</p>
                <p><span className="myEyebrow block">Category</span>{product.category}</p>
                <p><span className="myEyebrow block">Status</span>{(product.isActive == true) ? ("Active") : ("Inactive")}</p>
                <p><span className="myEyebrow block">Created At</span>{product.createdAt}</p>
                <p><span className="myEyebrow block">Updated At</span>{product.updatedAt}</p>
            </div>

            <Link href="/products" className="myButton mt-8">Back to products</Link>
        </div>
    )
}