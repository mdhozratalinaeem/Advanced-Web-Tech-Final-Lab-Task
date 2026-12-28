import CategoryProducts from "@/custom_components/CategoryProducts"

export const instant = false;

export default async function CategoryPage({ params }: {
    params: Promise<{
        category: string,
    }>
}) {
    const { category } = await params
    const categoryName = decodeURIComponent(category)
    return (
        <CategoryProducts category={categoryName}></CategoryProducts>
    )
}