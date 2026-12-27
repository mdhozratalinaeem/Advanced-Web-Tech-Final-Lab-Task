import Link from "next/link"
import { productArr } from "@/data/products"

export default function Home() {
  const totalProducts = productArr.length
  const activeProducts = productArr.filter((p) => p.isActive == true).length
  const totalStock = productArr.reduce((sum, p) => sum + p.stock, 0)

  return (
    <div className="myPage">
      <p className="myEyebrow">Inventory overview</p>
      <h1 className="myTitle">Product Inventory Dashboard</h1>
      <p className="mt-3 mb-10 text-lg text-stone-500">Every product, its stock and its status, in one place.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="myPanel myStatAccent">
          <p className="myEyebrow">Total products</p>
          <p className="myTitle mt-2">{totalProducts}</p>
        </div>
        <div className="myPanel myStatOk">
          <p className="myEyebrow">Active products</p>
          <p className="myTitle mt-2">{activeProducts}</p>
        </div>
        <div className="myPanel myStatInk">
          <p className="myEyebrow">Total stock</p>
          <p className="myTitle mt-2">{totalStock}</p>
        </div>
      </div>

      <Link href="/products" className="myButton mt-10">Browse products →</Link>
    </div>
  );
}