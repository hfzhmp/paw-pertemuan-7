import { PRODUCT_CATEGORIES } from '../data/initialProducts';
import type { CategoryFilter, StockFilter } from '../types/product';

interface FilterBarProps {
  searchQuery: string;
  selectedCategory: CategoryFilter;
  stockFilter: StockFilter;
  favoritesOnly: boolean;
  resultCount: number;
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: CategoryFilter) => void;
  onStockFilterChange: (stock: StockFilter) => void;
  onToggleFavoritesOnly: () => void;
  onResetFilters: () => void;
  onResetData: () => void;
}

const CATEGORIES: CategoryFilter[] = ['Semua', ...PRODUCT_CATEGORIES];
const STOCK_OPTIONS: StockFilter[] = ['Semua', 'Tersedia', 'Habis'];

export function FilterBar({
  searchQuery,
  selectedCategory,
  stockFilter,
  favoritesOnly,
  resultCount,
  onSearchChange,
  onCategoryChange,
  onStockFilterChange,
  onToggleFavoritesOnly,
  onResetFilters,
  onResetData,
}: FilterBarProps) {
  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'Semua' ||
    stockFilter !== 'Semua' ||
    favoritesOnly;

  return (
    <div className="card filter-panel">
      <div className="filter-top">
        <div className="field search-box">
          <label htmlFor="search-product" className="sr-only">
            Cari produk
          </label>
          <input
            id="search-product"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Cari nama produk atau merek..."
          />
        </div>

        <div className="filter-controls">
          <div className="field inline-select">
            <label htmlFor="stock-filter" className="sr-only">
              Filter status stok
            </label>
            <select
              id="stock-filter"
              value={stockFilter}
              onChange={(event) =>
                onStockFilterChange(event.target.value as StockFilter)
              }
            >
              {STOCK_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  Stok: {option}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className={`chip ${favoritesOnly ? 'is-active' : ''}`}
            aria-pressed={favoritesOnly}
            onClick={onToggleFavoritesOnly}
          >
            {favoritesOnly ? 'Hanya Favorit (Aktif)' : 'Hanya Favorit'}
          </button>
        </div>
      </div>

      <div className="category-row" role="group" aria-label="Filter kategori">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`chip ${selectedCategory === category ? 'is-active' : ''}`}
            aria-pressed={selectedCategory === category}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="filter-meta">
        <p className="result-count">
          Menampilkan <strong>{resultCount}</strong> produk
        </p>

        <div className="filter-meta-actions">
          {hasActiveFilter && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onResetFilters}
            >
              Reset Filter
            </button>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onResetData}
          >
            Reset Data Awal
          </button>
        </div>
      </div>
    </div>
  );
}