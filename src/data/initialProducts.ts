import type { Product, ProductCategory } from '../types/product';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Laptop & Aksesori',
  'Audio',
  'Tas & Apparel',
  'Alat Tulis',
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prd-1',
    name: 'Laptop Stand Aluminium Lipat',
    category: 'Laptop & Aksesori',
    price: 165000,
    inStock: true,
    isFavorite: true,
    brand: 'ErgoDesk',
    description:
      'Penyangga laptop dengan 6 level kemiringan agar posisi layar sejajar mata saat ngoding lama di kos atau kampus.',
  },
  {
    id: 'prd-2',
    name: 'Mouse Wireless Silent Click',
    category: 'Laptop & Aksesori',
    price: 129000,
    inStock: true,
    isFavorite: false,
    brand: 'KlikTech',
    description:
      'Mouse ringkas dengan klik senyap dan konektivitas 2.4 GHz, nyaman dipakai di perpustakaan atau ruang kelas.',
  },
  {
    id: 'prd-3',
    name: 'Earphone TWS Low Latency',
    category: 'Audio',
    price: 249000,
    inStock: false,
    isFavorite: true,
    brand: 'SoundBeat',
    description:
      'Earphone nirkabel dengan peredam bising pasif dan daya tahan baterai hingga 24 jam bersama casing.',
  },
  {
    id: 'prd-4',
    name: 'Ransel Komuter Anti-Air 22L',
    category: 'Tas & Apparel',
    price: 295000,
    inStock: true,
    isFavorite: false,
    brand: 'KarsaPack',
    description:
      'Kompartemen laptop khusus 14 inci dengan lapisan busa tebal, cocok untuk membawa laptop dan perlengkapan kuliah.',
  },
  {
    id: 'prd-5',
    name: 'Pulpen Gel Cepat Kering (Set 5)',
    category: 'Alat Tulis',
    price: 38000,
    inStock: true,
    isFavorite: false,
    brand: 'TintaRapi',
    description:
      'Ujung 0.5 mm tinta hitam pekat tidak mudah tembus kertas, pas untuk catatan kuliah dan sketsa wireframe.',
  },
  {
    id: 'prd-6',
    name: 'USB Hub Type-C 5-in-1',
    category: 'Laptop & Aksesori',
    price: 185000,
    inStock: true,
    isFavorite: false,
    brand: 'PortLink',
    description:
      'Menambah port USB 3.0, HDMI, dan pembaca kartu SD dalam satu bodi ringkas berbahan aluminium.',
  },
];