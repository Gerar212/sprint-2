export interface Category {
  id: number;
  name: string;
}

export interface Product {
  id: number;
  category_id: number;
  name: string;
  description: string | null;
  price: string;
  sku: string | null;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface CreateProductInput {
  category_id: number;
  name: string;
  description?: string;
  price: number;
  sku?: string;
}
