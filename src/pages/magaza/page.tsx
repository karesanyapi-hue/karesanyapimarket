import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';
import { useProducts } from '../../hooks/useProducts';
import { useCart } from '../../hooks/useCart';
import { useSiteSettings } from '../../hooks/useSiteSettings';

export default function MagazaPage() {
  const { products, loading } = useProducts();
  const { addToCart } = useCart();
  const { settings } = useSiteSettings();
  const showPrices = settings.showPrices;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [showInStockOnly, setShowInStockOnly] = useState(false);
  const [addedProducts, setAddedProducts] = useState<Set<number>>(new Set());
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 99999]);
  const [sliderInitialized, setSliderInitialized] = useState(false);

  const minProductPrice = products.length > 0 ? Math.floor(Math.min(...products.map(p => p.wholesalePrice))) : 0;
  const maxProductPrice = products.length > 0 ? Math.ceil(Math.max(...products.map(p => p.wholesalePrice))) : 99999;

  useEffect(() => {
    if (products.length > 0 && !sliderInitialized) {
      setPriceRange([minProductPrice, maxProductPrice]);
      setSliderInitialized(true);
    }
  }, [products, sliderInitialized, minProductPrice, maxProductPrice]);

  // Kategorileri ürünlerden dinamik olarak türet
  const dynamicCategories = Array.from(
    new Map(products.map(p => [p.categorySlug, { name: p.category, slug: p.categorySlug }])).values()
  );

  const categories = [
    { name: 'Tümü', slug: 'all', icon: 'ri-apps-line', count: products.length },
    ...dynamicCategories.map(cat => ({
      name: cat.name,
      slug: cat.slug,
      icon: 'ri-folder-line',
      count: products.filter(p => p.categorySlug === cat.slug).length,
    })),
  ];

  // Filtreleme
  let filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.categorySlug === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStock = !showInStockOnly || product.stock > 0;
    const matchesPrice = product.wholesalePrice >= priceRange[0] && product.wholesalePrice <= priceRange[1];
    return matchesCategory && matchesSearch && matchesStock && matchesPrice;
  });

  // Sıralama
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.wholesalePrice - b.wholesalePrice;
      case 'price-desc':
        return b.wholesalePrice - a.wholesalePrice;
      case 'name-asc':
        return a.name.localeCompare(b.name, 'tr');
      default:
        return 0;
    }
  });

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart(
      {
        id: product.id.toString(),
        name: product.name,
        image: product.image,
        retailPrice: product.retailPrice,
        wholesalePrice: product.wholesalePrice,
        category: product.category,
        unit: product.unit,
      },
      1
    );
    setAddedProducts(prev => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedProducts(prev => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 2000);
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('name-asc');
    setShowInStockOnly(false);
    setPriceRange([minProductPrice, maxProductPrice]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 py-0">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=modern%20construction%20materials%20store%20interior%20bright%20light%20airy%20white%20shelves%20organized%20building%20supplies%20cement%20tiles%20pipes%20clean%20minimalist%20warehouse%20soft%20warm%20lighting%20professional%20retail%20space%20wide%20angle&width=1400&height=400&seq=magaza-hero-banner-01&orientation=landscape"
            alt="Mağaza Banner"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
        </div>

        <div className="relative container mx-auto py-8 flex items-center justify-between">
          {/* Sol: Metin */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wide border border-orange-400/30">
              <i className="ri-store-2-line"></i>
              Yapı Market
            </div>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-white mb-2 leading-tight">
              Tüm Yapı <span className="text-orange-400">Malzemeleri</span><br />Tek Çatı Altında
            </h1>
            <p className="text-white/80 text-base mb-4">
              İhtiyacınız olan tüm yapı malzemeleri uygun fiyat ve hızlı teslimat garantisiyle burada.
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5 text-xs font-medium text-white">
                <i className="ri-truck-line text-orange-400"></i>
                Ücretsiz Kargo
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5 text-xs font-medium text-white">
                <i className="ri-shield-check-line text-green-400"></i>
                Kalite Garantisi
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5 text-xs font-medium text-white">
                <i className="ri-percent-line text-amber-400"></i>
                Toptan Fiyat
              </div>
            </div>
          </div>

          {/* Sağ: İstatistikler */}
          <div className="hidden lg:flex flex-col gap-3 mr-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-md px-4 py-3 text-center border border-orange-400/30">
              <div className="text-2xl font-extrabold text-orange-400">{products.length}+</div>
              <div className="text-xs text-white/70 font-medium mt-0.5">Ürün Çeşidi</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-md px-4 py-3 text-center border border-green-400/30">
              <div className="text-2xl font-extrabold text-green-400">%30</div>
              <div className="text-xs text-white/70 font-medium mt-0.5">İndirime Kadar</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-md px-4 py-3 text-center border border-amber-400/30">
              <div className="text-2xl font-extrabold text-amber-400">24h</div>
              <div className="text-xs text-white/70 font-medium mt-0.5">Hızlı Teslimat</div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto py-6">
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Sidebar - Filters */}
          <aside className="lg:w-52 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-md p-4 sticky top-4 max-h-[calc(100vh-2rem)] overflow-y-auto">
              {/* Search */}
              <div className="mb-4">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  <i className="ri-search-line mr-1.5"></i>
                  Ürün Ara
                </label>
                <input
                  type="text"
                  placeholder="Ürün adı..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Categories */}
              <div className="mb-4">
                <h3 className="text-xs font-semibold text-gray-700 mb-2">
                  <i className="ri-folder-line mr-1.5"></i>
                  Kategoriler
                </h3>
                <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
                  {categories.map(category => (
                    <button
                      key={category.slug}
                      onClick={() => setSelectedCategory(category.slug)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                        selectedCategory === category.slug
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <i className={`${category.icon} mr-1.5`}></i>
                      {category.name}
                      <span className="float-right text-xs opacity-75">({category.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div className="mb-4">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  <i className="ri-sort-desc mr-1.5"></i>
                  Sıralama
                </label>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
                >
                  <option value="name-asc">İsme Göre (A-Z)</option>
                  <option value="price-asc">Fiyat (Düşük → Yüksek)</option>
                  <option value="price-desc">Fiyat (Yüksek → Düşük)</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-gray-700">
                    <i className="ri-price-tag-3-line mr-1.5"></i>
                    Fiyat Aralığı
                  </label>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-md">
                    ₺{priceRange[0].toLocaleString('tr-TR')}
                  </span>
                  <span className="text-xs text-gray-400">—</span>
                  <span className="text-xs font-semibold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-md">
                    ₺{priceRange[1].toLocaleString('tr-TR')}
                  </span>
                </div>
                {/* Min slider */}
                <div className="relative mb-2">
                  <input
                    type="range"
                    min={minProductPrice}
                    max={maxProductPrice}
                    value={priceRange[0]}
                    onChange={e => {
                      const val = Number(e.target.value);
                      if (val <= priceRange[1]) setPriceRange([val, priceRange[1]]);
                    }}
                    className="w-full h-1.5 appearance-none rounded-full cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #e5e7eb ${((priceRange[0] - minProductPrice) / (maxProductPrice - minProductPrice || 1)) * 100}%, #f97316 ${((priceRange[0] - minProductPrice) / (maxProductPrice - minProductPrice || 1)) * 100}%, #f97316 ${((priceRange[1] - minProductPrice) / (maxProductPrice - minProductPrice || 1)) * 100}%, #e5e7eb ${((priceRange[1] - minProductPrice) / (maxProductPrice - minProductPrice || 1)) * 100}%)`
                    }}
                  />
                </div>
                {/* Max slider */}
                <div className="relative">
                  <input
                    type="range"
                    min={minProductPrice}
                    max={maxProductPrice}
                    value={priceRange[1]}
                    onChange={e => {
                      const val = Number(e.target.value);
                      if (val >= priceRange[0]) setPriceRange([priceRange[0], val]);
                    }}
                    className="w-full h-1.5 appearance-none rounded-full cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #e5e7eb ${((priceRange[0] - minProductPrice) / (maxProductPrice - minProductPrice || 1)) * 100}%, #f97316 ${((priceRange[0] - minProductPrice) / (maxProductPrice - minProductPrice || 1)) * 100}%, #f97316 ${((priceRange[1] - minProductPrice) / (maxProductPrice - minProductPrice || 1)) * 100}%, #e5e7eb ${((priceRange[1] - minProductPrice) / (maxProductPrice - minProductPrice || 1)) * 100}%)`
                    }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-gray-400">₺{minProductPrice.toLocaleString('tr-TR')}</span>
                  <span className="text-xs text-gray-400">₺{maxProductPrice.toLocaleString('tr-TR')}</span>
                </div>
              </div>

              {/* Stock Filter */}
              <div className="mb-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showInStockOnly}
                    onChange={e => setShowInStockOnly(e.target.checked)}
                    className="w-3.5 h-3.5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                  />
                  <span className="ml-2 text-xs font-medium text-gray-700">Sadece Stokta Olanlar</span>
                </label>
              </div>

              {/* Clear Filters */}
              <Button
                onClick={clearFilters}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap"
              >
                <i className="ri-refresh-line mr-1.5"></i>
                Filtreleri Temizle
              </Button>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="flex-1 min-w-0">
            {/* Results Info */}
            <div className="bg-white rounded-xl shadow-md p-3 mb-4 flex items-center justify-between">
              <div className="text-xs text-gray-600">
                <strong className="text-gray-900">{filteredProducts.length}</strong> ürün bulundu
              </div>
            </div>

            {/* Loading */}
            {loading ? (
              <div className="flex items-center justify-center py-24">
                <i className="ri-loader-4-line text-5xl text-blue-600 animate-spin"></i>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <i className="ri-inbox-line text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Ürün Bulunamadı</h3>
                <p className="text-gray-600 mb-6">Arama kriterlerinize uygun ürün bulunamadı.</p>
                <Button
                  onClick={clearFilters}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-all whitespace-nowrap"
                >
                  Filtreleri Temizle
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-product-shop>
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
                  >
                    <div className="relative h-44 overflow-hidden bg-white border-b border-gray-100">
                      {/* Marka Badgei */}
                      <div className="absolute top-2 left-2 z-10 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-md px-2 py-0.5 shadow-sm">
                        <span className="text-xs font-bold text-gray-800 tracking-wide">
                          {product.name.split(' ')[0]}
                        </span>
                      </div>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.stock < 10 && product.stock > 0 && (
                        <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                          Son {product.stock} adet
                        </div>
                      )}
                      {product.stock === 0 && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <span className="text-white font-bold text-base">Stokta Yok</span>
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <Link to={`/urun/${product.id}`} className="block">
                        <h3 className="font-semibold text-gray-900 mb-1.5 hover:text-orange-500 transition-colors line-clamp-2 text-sm">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-gray-500 mb-2 line-clamp-2">{product.description}</p>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          {showPrices ? (
                            <>
                              <div className="text-xs text-gray-500 line-through">
                                ₺{product.retailPrice.toFixed(2)}
                              </div>
                              <div className="text-base font-bold text-[#E85D04]">
                                ₺{product.wholesalePrice.toFixed(2)}
                              </div>
                            </>
                          ) : (
                            <div className="text-xs text-gray-400 italic">Fiyat için iletişime geçin</div>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">{product.unit}</div>
                      </div>
                      <Button
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                        className={`w-full py-1.5 rounded-lg font-semibold transition-all whitespace-nowrap text-xs ${
                          addedProducts.has(product.id)
                            ? 'bg-green-500 text-white'
                            : product.stock === 0
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                      >
                        {addedProducts.has(product.id) ? (
                          <>
                            <i className="ri-check-line mr-1.5"></i>Eklendi!
                          </>
                        ) : product.stock === 0 ? (
                          'Stokta Yok'
                        ) : (
                          <>
                            <i className="ri-shopping-cart-line mr-1.5"></i>Sepete Ekle
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
