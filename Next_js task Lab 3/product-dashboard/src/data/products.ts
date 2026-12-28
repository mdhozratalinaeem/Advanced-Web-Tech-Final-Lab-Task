import type { Product } from "@/types/product"

const p1: Product = {
    id: 1,
    name: "iPhone 15",
    description: "Apple smartphone with 128GB storage",
    price: 999.99,
    stock: 25,
    category: "Electronics",
    isActive: true,
    createdAt: "2026-12-01",
    updatedAt: "2026-12-01",
}

const p2: Product = {
    id: 2,
    name: "Samsung Galaxy S24",
    description: "Android smartphone with AMOLED display",
    price: 899.99,
    stock: 15,
    category: "Electronics",
    isActive: true,
    createdAt: "2026-12-02",
    updatedAt: "2026-12-02",
}

const p3: Product = {
    id: 3,
    name: "Office Chair",
    description: "Comfortable chair with back support",
    price: 149.5,
    stock: 8,
    category: "Furniture",
    isActive: true,
    createdAt: "2026-12-03",
    updatedAt: "2026-12-03",
}

const p4: Product = {
    id: 4,
    name: "Wooden Table",
    description: null,
    price: 220,
    stock: 5,
    category: "Furniture",
    isActive: true,
    createdAt: "2026-12-04",
    updatedAt: "2026-12-04",
}

const p5: Product = {
    id: 5,
    name: "Cotton T-Shirt",
    description: "100% cotton, size M",
    price: 12.99,
    stock: 100,
    category: "Clothing",
    isActive: false,
    createdAt: "2026-12-05",
    updatedAt: "2026-12-05",
}

const p6: Product = {
    id: 6,
    name: "Denim Jeans",
    description: "Blue slim fit jeans",
    price: 39.99,
    stock: 40,
    category: "Clothing",
    isActive: true,
    createdAt: "2026-12-06",
    updatedAt: "2026-12-06",
}

export const productArr: Product[] = [p1, p2, p3, p4, p5, p6]