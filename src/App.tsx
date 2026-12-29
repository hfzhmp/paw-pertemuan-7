import { useEffect, useState } from 'react';
import { ConceptGuide } from './components/ConceptGuide';
import { FilterBar } from './components/FilterBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductForm } from './components/ProductForm';
import { ProductList } from './components/ProductList';
import { SummaryStats } from './components/SummaryStats';
import { INITIAL_PRODUCTS } from './data/initialProducts';
import type {
  CategoryFilter,
  NewProductInput,
  Product,
  StockFilter,
} from './types/product';

const STORAGE_KEY = 'kampusgear_react_products_v1';
const STUDENT_NAME = 'Hafizh Maulana Praditya';
const STUDENT_NIM = '1247050081';

function loadInitialProducts(): Product[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return INITIAL_PRODUCTS;
    }
    const parsed = JSON.parse(saved) as Product[];
    return Array.isArray(parsed) ? parsed : INITIAL_PRODUCTS;
  } catch {
    return INITIAL_PRODUCTS;
  }
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(loadInitialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('Semua');
  const [stockFilter, setStockFilter] = useState<StockFilter>('Semua');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Abaikan jika localStorage penuh atau tidak tersedia
    }
  }, [products]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      normalizedQuery === '' ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.brand.toLowerCase().includes(normalizedQuery);
    const matchesCategory =
      selectedCategory === 'Semua' || product.category === selectedCategory;
    const matchesStock =
      stockFilter === 'Semua' ||
      (stockFilter === 'Tersedia' ? product.inStock : !product.inStock);
    const matchesFavorite = !favoritesOnly || product.isFavorite;

    return matchesSearch && matchesCategory && matchesStock && matchesFavorite;
  });

  const availableProducts = products.filter((item) => item.inStock).length;
  const favoriteProducts = products.filter((item) => item.isFavorite).length;
  const totalCatalogValue = products.reduce((sum, item) => sum + item.price, 0);

  function handleAddProduct(input: NewProductInput) {
    const newId =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `prd-${Date.now()}`;

    const newProduct: Product = {
      id: newId,
      name: input.name,
      brand: input.brand,
      category: input.category,
      price: input.price,
      description: input.description,
      inStock: input.inStock,
      isFavorite: false,
    };

    setProducts((prev) => [newProduct, ...prev]);
    setShowForm(false);
  }

  function handleToggleFavorite(id: string) {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item,
      ),
    );
  }

  function handleToggleStock(id: string) {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, inStock: !item.inStock } : item,
      ),
    );
  }

  function handleDeleteProduct(id: string) {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }

  function handleResetFilters() {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setStockFilter('Semua');
    setFavoritesOnly(false);
  }

  function handleResetData() {
    if (window.confirm('Kembalikan katalog ke 6 produk contoh awal?')) {
      setProducts(INITIAL_PRODUCTS);
      handleResetFilters();
    }
  }

  return (
    <div className="app-shell">
      <Header
        appName="KampusGear"
        studentName={STUDENT_NAME}
        studentNim={STUDENT_NIM}
        favoriteCount={favoriteProducts}
        showForm={showForm}
        onToggleForm={() => setShowForm((prev) => !prev)}
      />

      <main className="container main-content">
        <SummaryStats
          totalProducts={products.length}
          availableProducts={availableProducts}
          favoriteProducts={favoriteProducts}
          totalCatalogValue={totalCatalogValue}
        />

        {showForm && (
          <ProductForm
            onAddProduct={handleAddProduct}
            onClose={() => setShowForm(false)}
          />
        )}

        <section
          id="katalog"
          className="catalog-section"
          aria-labelledby="catalog-heading"
        >
          <div className="catalog-header">
            <h2 id="catalog-heading">Daftar Katalog Produk</h2>
            {!showForm && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setShowForm(true)}
              >
                + Tambah Produk
              </button>
            )}
          </div>

          <FilterBar
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            stockFilter={stockFilter}
            favoritesOnly={favoritesOnly}
            resultCount={filteredProducts.length}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onStockFilterChange={setStockFilter}
            onToggleFavoritesOnly={() => setFavoritesOnly((prev) => !prev)}
            onResetFilters={handleResetFilters}
            onResetData={handleResetData}
          />

          <ProductList
            products={filteredProducts}
            onToggleFavorite={handleToggleFavorite}
            onToggleStock={handleToggleStock}
            onDelete={handleDeleteProduct}
            onResetFilters={handleResetFilters}
          />
        </section>

        <ConceptGuide />
      </main>

      <Footer
        studentName={STUDENT_NAME}
        studentNim={STUDENT_NIM}
        githubUrl="https://github.com/hfzhmp"
        portfolioUrl="https://hafizh-portofolio-sandy.vercel.app"
      />
    </div>
  );
}