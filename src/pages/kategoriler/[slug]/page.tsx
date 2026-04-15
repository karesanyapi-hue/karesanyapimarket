import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';
import { products, categories } from '../../../mocks/products';
import { useCart } from '../../../hooks/useCart';
import { useSiteSettings } from '../../../hooks/useSiteSettings';

interface Product {
  id: number;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  image: string;
  retailPrice: number;
  wholesalePrice: number;
  stock: number;
  unit: string;
  specs: string[];
}

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export default function KategoriDetay() {
  const { slug } = useParams<{ slug: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [addedProductId, setAddedProductId] = useState<number | null>(null);
  const { addToCart } = useCart();
  const { settings } = useSiteSettings();
  const showPrices = settings.showPrices;

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const foundCategory = categories.find(c => c.slug === slug);
    if (foundCategory) {
      setCategory(foundCategory);
      
      const filtered = products.filter(p => p.categorySlug === slug);
      setCategoryProducts(filtered);
      setFilteredProducts(filtered);
    }
  }, [slug]);

  useEffect(() => {
    let result = [...categoryProducts];

    // Arama filtresi
    if (searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sıralama
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.wholesalePrice - b.wholesalePrice);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.wholesalePrice - a.wholesalePrice);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name, 'tr'));
    }

    setFilteredProducts(result);
  }, [searchQuery, sortBy, categoryProducts]);

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id.toString(),
      name: product.name,
      image: product.image,
      retailPrice: product.retailPrice,
      wholesalePrice: product.wholesalePrice,
      category: product.category
    }, 1);
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 1500);
  };

  if (!category) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <i className="ri-error-warning-line text-6xl text-gray-300 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Kategori Bulunamadı</h2>
          <p className="text-gray-600 mb-6">Aradığınız kategori mevcut değil.</p>
          <Link to="/kategoriler" className="inline-block bg-[#0077B6] text-white px-6 py-3 rounded-lg hover:bg-[#023E8A] transition-colors whitespace-nowrap cursor-pointer">
            Kategorilere Dön
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#0077B6] transition-colors cursor-pointer">Ana Sayfa</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <Link to="/kategoriler" className="hover:text-[#0077B6] transition-colors cursor-pointer">Kategoriler</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <span className="text-gray-800 font-medium">{category.name}</span>
          </div>
        </div>
      </div>

      {/* Category Header */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-[#0077B6] to-[#023E8A] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={category.image} 
            alt={category.name}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <i className="ri-box-3-line text-4xl w-10 h-10 flex items-center justify-center"></i>
              <h1 className="text-4xl md:text-5xl font-bold">{category.name}</h1>
            </div>
            <p className="text-lg text-gray-100 mb-4">
              {category.description}
            </p>
            <div className="flex items-center gap-2 text-gray-200">
              <i className="ri-shopping-bag-line w-5 h-5 flex items-center justify-center"></i>
              <span className="font-medium">{filteredProducts.length} Ürün Bulundu</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="w-full md:w-96">
              <div className="relative">
                <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 flex items-center justify-center"></i>
                <input
                  type="text"
                  placeholder="Ürün ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077B6] text-sm"
                />
              </div>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <span className="text-sm text-gray-600 whitespace-nowrap">Sırala:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077B6] text-sm cursor-pointer"
              >
                <option value="default">Varsayılan</option>
                <option value="price-asc">Fiyat (Düşük → Yüksek)</option>
                <option value="price-desc">Fiyat (Yüksek → Düşük)</option>
                <option value="name-asc">İsim (A-Z)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
                  data-product-shop
                >
                  <Link to={`/urun/${product.id}`} className="block cursor-pointer">
                    <div className="w-full h-64 bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden group">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.stock === 0 && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold">
                            Stokta Yok
                          </span>
                        </div>
                      )}
                    </div>
                  </Link>

                  <div className="p-4 flex flex-col flex-grow">
                    <Link to={`/urun/${product.id}`} className="cursor-pointer">
                      <span className="text-xs text-[#0077B6] font-medium">{product.category}</span>
                      <h3 className="font-bold text-gray-900 mt-1 mb-2 line-clamp-2 hover:text-[#0077B6] transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                    </Link>

                    <div className="mt-auto">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          {showPrices ? (
                            <>
                              <p className="text-xs text-gray-500 line-through">{product.retailPrice} ₺</p>
                              <p className="text-xl font-bold text-[#E85D04]">{product.wholesalePrice} ₺</p>
                            </>
                          ) : (
                            <p className="text-sm text-gray-400 italic">Fiyat için iletişime geçin</p>
                          )}
                        </div>
                        {product.stock > 0 && (
                          <div className="flex items-center gap-1 text-xs text-green-600">
                            <i className="ri-checkbox-circle-fill w-4 h-4 flex items-center justify-center"></i>
                            <span>Stokta</span>
                          </div>
                        )}
                      </div>

                      {product.stock > 0 ? (
                        <button
                          onClick={() => handleAddToCart(product)}
                          className={`w-full py-2.5 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                            addedProductId === product.id
                              ? 'bg-green-600 text-white'
                              : 'bg-[#0077B6] text-white hover:bg-[#023E8A]'
                          }`}
                        >
                          <i className={`${addedProductId === product.id ? 'ri-check-line' : 'ri-shopping-cart-line'} w-5 h-5 flex items-center justify-center`}></i>
                          {addedProductId === product.id ? 'Eklendi!' : 'Sepete Ekle'}
                        </button>
                      ) : (
                        <button
                          disabled
                          className="w-full bg-gray-300 text-gray-500 py-2.5 rounded-lg font-semibold cursor-not-allowed whitespace-nowrap"
                        >
                          Stokta Yok
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <i className="ri-inbox-line text-6xl text-gray-300 mb-4"></i>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Ürün Bulunamadı</h3>
              <p className="text-gray-600 mb-6">
                Arama kriterlerinize uygun ürün bulunamadı. Lütfen farklı bir arama yapın.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSortBy('default');
                }}
                className="inline-block bg-[#0077B6] text-white px-6 py-3 rounded-lg hover:bg-[#023E8A] transition-colors whitespace-nowrap cursor-pointer"
              >
                Filtreleri Temizle
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Other Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Diğer Kategoriler</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories
              .filter(cat => cat.slug !== slug)
              .map((cat) => (
                <Link
                  key={cat.id}
                  to={`/kategoriler/${cat.slug}`}
                  className="bg-gray-50 rounded-lg p-4 text-center hover:bg-[#0077B6] hover:text-white transition-all duration-300 group cursor-pointer"
                >
                  <i className="ri-box-3-line text-3xl mb-2 text-[#0077B6] group-hover:text-white w-8 h-8 flex items-center justify-center mx-auto"></i>
                  <h3 className="font-semibold text-sm mb-1">{cat.name}</h3>
                  <p className="text-xs text-gray-500 group-hover:text-gray-200">{cat.productCount} Ürün</p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Category Info */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 text-center">
                <div className="w-12 h-12 flex items-center justify-center bg-[#0077B6]/10 rounded-full mx-auto mb-4">
                  <i className="ri-shield-check-line text-2xl text-[#0077B6] w-6 h-6 flex items-center justify-center"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Kaliteli Ürünler</h3>
                <p className="text-sm text-gray-600">Güvenilir markalardan seçilmiş ürünler</p>
              </div>
              <div className="bg-white rounded-lg p-6 text-center">
                <div className="w-12 h-12 flex items-center justify-center bg-[#E85D04]/10 rounded-full mx-auto mb-4">
                  <i className="ri-truck-line text-2xl text-[#E85D04] w-6 h-6 flex items-center justify-center"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Hızlı Kargo</h3>
                <p className="text-sm text-gray-600">3000 TL üzeri ücretsiz kargo</p>
              </div>
              <div className="bg-white rounded-lg p-6 text-center">
                <div className="w-12 h-12 flex items-center justify-center bg-[#0077B6]/10 rounded-full mx-auto mb-4">
                  <i className="ri-customer-service-2-line text-2xl text-[#0077B6] w-6 h-6 flex items-center justify-center"></i>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Profesyonel Destek</h3>
                <p className="text-sm text-gray-600">Uzman ekibimiz her zaman yanınızda</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}