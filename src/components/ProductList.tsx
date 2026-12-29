import { ProductCard } from './ProductCard';
import type { Product } from '../types/product';

interface ProductListProps {
  products: Product[];
  onToggleFavorite: (id: string) => void;
  onToggleStock: (id: string) => void;
  onDelete: (id: string) => void;
  onResetFilters: () => void;
}

export function ProductList({
  products,
  onToggleFavorite,
  onToggleStock,
  onDelete,
  onResetFilters,
}: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="card empty-state" role="status">
        <h3>Produk tidak ditemukan</h3>
        <p>Coba ubah kata kunci pencarian atau reset filter yang aktif.</p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onResetFilters}
        >
          Tampilkan Semua Produk
        </button>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onToggleFavorite={onToggleFavorite}
          onToggleStock={onToggleStock}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}