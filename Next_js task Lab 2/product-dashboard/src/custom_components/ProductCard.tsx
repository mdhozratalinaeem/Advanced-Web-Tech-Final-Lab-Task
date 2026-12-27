import Link from "next/link"
import styles from "./ProductCard.module.css"
import type { Product } from "@/types/product"

interface productCardProp {
    product: Product,
}

export default function ProductCard({ product }: productCardProp) {
    return (
        <div className={(product.isActive == true) ? (styles.card) : (`${styles.card} ${styles.inactiveCard}`)}>
            <div className={styles.topRow}>
                <span className={styles.category}>{product.category}</span>
                {
                    (product.isActive == true) ? (<span className={styles.active}>Active</span>) : (<span className={styles.inactive}>Inactive</span>)
                }
            </div>

            <h2 className={styles.name}>{product.name}</h2>

            {
                (product.description != null && product.description != "") ? (<p className={styles.description}>{product.description}</p>) : (<p className={`${styles.description} ${styles.noDescription}`}>No description</p>)
            }

            <div className={styles.bottomRow}>
                <span className={styles.price}>${Number(product.price).toFixed(2)}</span>
                <span className={styles.stock}>Stock: {product.stock}</span>
            </div>

            <Link href={`/products/${product.id}`} className={styles.link}>View details →</Link>
        </div>
    )
}