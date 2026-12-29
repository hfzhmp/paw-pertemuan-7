import { useState, type FormEvent } from 'react';
import { PRODUCT_CATEGORIES } from '../data/initialProducts';
import type { NewProductInput, ProductCategory } from '../types/product';

interface ProductFormProps {
  onAddProduct: (input: NewProductInput) => void;
  onClose: () => void;
}

export function ProductForm({ onAddProduct, onClose }: ProductFormProps) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Laptop & Aksesori');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [inStock, setInStock] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedBrand = brand.trim();
    const trimmedDescription = description.trim();
    const numericPrice = Number(price);

    if (!trimmedName || !trimmedBrand) {
      setErrorMessage('Nama produk dan merek wajib diisi.');
      return;
    }

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setErrorMessage('Harga harus berupa angka lebih dari 0.');
      return;
    }

    onAddProduct({
      name: trimmedName,
      brand: trimmedBrand,
      category,
      price: numericPrice,
      description:
        trimmedDescription ||
        'Perlengkapan kuliah pilihan yang siap digunakan sehari-hari.',
      inStock,
    });

    setName('');
    setBrand('');
    setPrice('');
    setDescription('');
    setCategory('Laptop & Aksesori');
    setInStock(true);
    setErrorMessage('');
  }

  return (
    <section className="card form-card" aria-labelledby="form-heading">
      <div className="section-heading">
        <h2 id="form-heading">Tambah Produk Baru</h2>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onClose}
        >
          Sembunyikan
        </button>
      </div>

      <form className="product-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="product-name">Nama Produk *</label>
            <input
              id="product-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Contoh: Keyboard Mechanical 65%"
              maxLength={80}
            />
          </div>

          <div className="field">
            <label htmlFor="product-brand">Merek *</label>
            <input
              id="product-brand"
              type="text"
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              placeholder="Contoh: KeyLab"
              maxLength={40}
            />
          </div>

          <div className="field">
            <label htmlFor="product-category">Kategori</label>
            <select
              id="product-category"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as ProductCategory)
              }
            >
              {PRODUCT_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="product-price">Harga (Rp) *</label>
            <input
              id="product-price"
              type="number"
              min="1000"
              step="1000"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="Contoh: 350000"
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="product-description">Deskripsi Singkat</label>
          <textarea
            id="product-description"
            rows={2}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Jelaskan kegunaan atau keunggulan produk..."
            maxLength={220}
          />
        </div>

        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(event) => setInStock(event.target.checked)}
          />
          <span>Produk langsung berstatus Tersedia</span>
        </label>

        {errorMessage && (
          <p className="form-error" role="alert">
            {errorMessage}
          </p>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Simpan ke Katalog
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
          >
            Batal
          </button>
        </div>
      </form>
    </section>
  );
}