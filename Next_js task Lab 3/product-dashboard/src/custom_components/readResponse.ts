import type { Product } from "@/types/product"

export function getProductList(responseData: unknown): Product[] {
    if (Array.isArray(responseData)) {
        return responseData
    }
    if (responseData != null && typeof responseData === "object") {
        const obj = responseData as Record<string, unknown>
        for (const key of Object.keys(obj)) {
            if (Array.isArray(obj[key])) {
                return obj[key] as Product[]
            }
        }
    }
    return []
}

export function getOneProduct(responseData: unknown): Product | null {
    if (responseData == null || typeof responseData !== "object") {
        return null
    }
    const obj = responseData as Record<string, unknown>
    if (obj.id != undefined) {
        return obj as unknown as Product
    }
    for (const key of Object.keys(obj)) {
        const value = obj[key] as Record<string, unknown> | null
        if (value != null && typeof value === "object" && value.id != undefined) {
            return value as unknown as Product
        }
    }
    return null
}