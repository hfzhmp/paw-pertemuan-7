interface HeaderProps {
  appName: string;
  studentName: string;
  studentNim: string;
  favoriteCount: number;
  showForm: boolean;
  onToggleForm: () => void;
}

export function Header({
  appName,
  studentName,
  studentNim,
  favoriteCount,
  showForm,
  onToggleForm,
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand-block">
          <p className="eyebrow">
            {studentName} &bull; NIM {studentNim}
          </p>
          <h1>{appName}</h1>
          <p className="subtitle">
            Katalog perlengkapan kuliah &amp; tech berbasis React + Vite
          </p>
        </div>

        <nav className="main-nav" aria-label="Navigasi utama">
          <a href="#ringkasan">Ringkasan</a>
          <a href="#katalog">Katalog</a>
          <a href="#konsep-react">Penjelasan</a>
          <a
            href="https://hafizh-portofolio-sandy.vercel.app"
            className="nav-outline"
          >
            Portofolio
          </a>
        </nav>

        <div className="header-actions">
          <span className="fav-pill" aria-live="polite">
            Favorit: <strong>{favoriteCount}</strong>
          </span>
          <button
            type="button"
            className="btn btn-light"
            onClick={onToggleForm}
          >
            {showForm ? 'Tutup Form' : '+ Tambah Produk'}
          </button>
        </div>
      </div>
    </header>
  );
}