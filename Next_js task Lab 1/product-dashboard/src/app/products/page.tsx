import ProductCard from "@/custom_components/ProductCard"
import { productArr } from "@/data/products"

export default function Products() {
    return (
        <div className="myPage">
            <p className="myEyebrow">Catalogue</p>
            <h1 className="myTitle mb-8">Products</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    productArr.map((p) => (
                        <ProductCard key={p.id} product={p}></ProductCard>
                    ))
                }
            </div>
        </div>
    )
}