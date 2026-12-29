import { useState } from 'react';

interface ConceptItem {
  title: string;
  description: string;
}

const CONCEPTS: ConceptItem[] = [
  {
    title: 'Components (9 File Terpisah)',
    description:
      'Antarmuka dipecah ke dalam Header, SummaryStats, ProductForm, FilterBar, ProductList, ProductCard, Badge, ConceptGuide, dan Footer. Komponen Badge dan ProductCard dipakai berulang kali (reusable).',
  },
  {
    title: 'Props (Parent ke Child)',
    description:
      'Komponen App mengirimkan data seperti daftar produk, jumlah favorit, dan label badge serta fungsi callback (onAddProduct, onDelete, onToggleFavorite, onToggleStock) menuju komponen anak.',
  },
  {
    title: 'State (useState)',
    description:
      'State global aplikasi (products, searchQuery, selectedCategory, stockFilter, favoritesOnly, showForm) dikelola di App.tsx, sementara state lokal seperti showDetail berada di ProductCard.tsx dan state input form di ProductForm.tsx.',
  },
  {
    title: 'Event Handling, Conditional & List Rendering',
    description:
      'Aksi pengguna ditangani lewat onClick, onChange, dan onSubmit. Tampilan berubah otomatis dengan conditional rendering (form, detail, empty state), sedangkan daftar kartu dan filter dirender memakai map() dan key unik.',
  },
];

export function ConceptGuide() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section
      id="konsep-react"
      className="card guide-section"
      aria-labelledby="guide-heading"
    >
      <div className="section-heading">
        <h2 id="guide-heading">Penjelasan Penerapan Konsep React</h2>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
        >
          {isOpen ? 'Sembunyikan' : 'Tampilkan'}
        </button>
      </div>

      {isOpen && (
        <div className="guide-grid">
          {CONCEPTS.map((item) => (
            <article key={item.title} className="guide-item">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}