export interface Product { id: number; categoryId: number; name: string; description: string | null; price: number; sku: string; active: boolean; createdAt: Date }
export interface CreateProductInput { categoryId: number; name: string; description?: string; price: number; sku: string; active?: boolean }
export interface UpdateProductInput { categoryId?: number; name?: string; description?: string; price?: number; sku?: string; active?: boolean }
