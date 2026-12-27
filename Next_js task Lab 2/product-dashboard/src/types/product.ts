export type Product = {
    id: number,
    name: string,
    description: string | null,
    price: number | string,
    stock: number,
    category: string,
    isActive: boolean,
    createdAt: string,
    updatedAt: string,
}

export type ProductFormData = {
    name: string,
    description: string,
    price: string,
    stock: string,
    category: string,
    isActive: boolean,
}

// the backend wraps every response like this: { message, count, data }
export type ApiResponse<T> = {
    message: string,
    count?: number,
    data: T,
}
