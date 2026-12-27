import Link from "next/link"

export default function NotFound() {
    return (
        <div className="myPage text-center">
            <p className="myEyebrow">Error 404</p>
            <h1 className="myTitle">Not Found</h1>
            <p className="mt-3 text-stone-500"> Your Request Resource is Not Found</p>
            <Link href="/products" className="myButton mt-8">Back to products</Link>
        </div>
    )
}