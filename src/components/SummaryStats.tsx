import { formatRupiah } from '../utils/format';

interface SummaryStatsProps {
  totalProducts: number;
  availableProducts: number;
  favoriteProducts: number;
  totalCatalogValue: number;
}

export function SummaryStats({
  totalProducts,
  availableProducts,
  favoriteProducts,
  totalCatalogValue,
}: SummaryStatsProps) {
  return (
    <section
      id="ringkasan"
      className="stats-grid"
      aria-label="Ringkasan katalog produk"
    >
      <article className="stat-card">
        <span className="stat-label">Total Produk</span>
        <strong className="stat-value">{totalProducts}</strong>
      </article>
      <article className="stat-card">
        <span className="stat-label">Stok Tersedia</span>
        <strong className="stat-value stat-success">{availableProducts}</strong>
      </article>
      <article className="stat-card">
        <span className="stat-label">Disimpan (Favorit)</span>
        <strong className="stat-value stat-accent">{favoriteProducts}</strong>
      </article>
      <article className="stat-card">
        <span className="stat-label">Total Nilai Katalog</span>
        <strong className="stat-value stat-price">
          {formatRupiah(totalCatalogValue)}
        </strong>
      </article>
    </section>
  );
}