import { useState } from 'react';
import { Badge } from './Badge';
import { formatRupiah } from '../utils/format';
import type { Product, ProductCategory } from '../types/product';

interface ProductCardProps {
  product: Product;
  onToggleFavorite: (id: string) => void;
  onToggleStock: (id: string) => void;
  onDelete: (id: string) => void;
}

const CATEGORY_COLORS: Record<ProductCategory, string> = {
  'Laptop & Aksesori': '#1e3a5f',
  Audio: '#334155',
  'Tas & Apparel': '#0f766e',
  'Alat Tulis': '#6d28d9',
};

const CATEGORY_SHORT: Record<ProductCategory, string> = {
  'Laptop & Aksesori': 'TECH',
  Audio: 'AUDIO',
  'Tas & Apparel': 'GEAR',
  'Alat Tulis': 'NOTES',
};

export function ProductCard({
  product,
  onToggleFavorite,
  onToggleStock,
  onDelete,
}: ProductCardProps) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <article
      className={`product-card ${product.inStock ? '' : 'is-out-of-stock'}`}
    >
      <div
        className="product-banner"
        style={{ backgroundColor: CATEGORY_COLORS[product.category] }}
        aria-hidden="true"
      >
        <span className="banner-tag">{CATEGORY_SHORT[product.category]}</span>
        <span className="banner-brand">{product.brand}</span>
      </div>

      <div className="product-body">
        <div className="badge-row">
          <Badge label={product.category} variant="info" />
          <Badge
            label={product.inStock ? 'Tersedia' : 'Habis'}
            variant={product.inStock ? 'success' : 'danger'}
          />
          {product.isFavorite && <Badge label="Favorit" variant="warning" />}
        </div>

        <h3 className="product-title">{product.name}</h3>
        <p className="product-price">{formatRupiah(product.price)}</p>

        {showDetail && (
          <p className="product-description">{product.description}</p>
        )}

        <div className="card-actions">
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => setShowDetail((prev) => !prev)}
            aria-expanded={showDetail}
          >
            {showDetail ? 'Sembunyikan Detail' : 'Lihat Detail'}
          </button>

          <button
            type="button"
            className={`btn btn-sm ${product.isFavorite ? 'btn-warning' : 'btn-secondary'}`}
            onClick={() => onToggleFavorite(product.id)}
          >
            {product.isFavorite ? 'Batal Favorit' : 'Simpan'}
          </button>

          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => onToggleStock(product.id)}
          >
            {product.inStock ? 'Tandai Habis' : 'Tandai Tersedia'}
          </button>

          <button
            type="button"
            className="btn btn-sm btn-danger"
            onClick={() => onDelete(product.id)}
          >
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
}