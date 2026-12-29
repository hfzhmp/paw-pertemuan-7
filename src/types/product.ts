export type ProductCategory =
  | 'Laptop & Aksesori'
  | 'Audio'
  | 'Tas & Apparel'
  | 'Alat Tulis';

export type CategoryFilter = 'Semua' | ProductCategory;
export type StockFilter = 'Semua' | 'Tersedia' | 'Habis';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  inStock: boolean;
  isFavorite: boolean;
  description: string;
  brand: string;
}

export interface NewProductInput {
  name: string;
  category: ProductCategory;
  price: number;
  brand: string;
  description: string;
  inStock: boolean;
}