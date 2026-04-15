import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import { useProducts, Product } from '../../hooks/useProducts';
import { useCart } from '../../hooks/useCart';
import { useSiteSettings } from '../../hooks/useSiteSettings';

export default function UrunDetay() {
  const { id } = useParams<{ id: string }>();
  const { products, loading } = useProducts();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [addedRelated, setAddedRelated] = useState<number | null>(null);
  const { addToCart } = useCart();
  const { settings } = useSiteSettings();
  const showPrices = settings.showPrices;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (products.length === 0) return;
    const foundProduct = products.find(p => p.id === Number(id));
    if (foundProduct) {
      setProduct(foundProduct);
      const related = products
        .filter(p => p.categorySlug === foundProduct.categorySlug && p.id !== foundProduct.id)
        .slice(0, 8);
      setRelatedProducts(related);
    } else {
      setProduct(null);
    }
  }, [id, products]);

  const handleQuantityChange = (type: 'increase' | 'decrease') => {
    if (type === 'increase' && quantity < (product?.stock || 0)) {
      setQuantity(quantity + 1);
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    if (product) {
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
        quantity
      );
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const handleRelatedAddToCart = (e: React.MouseEvent, relatedProduct: Product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(
      {
        id: relatedProduct.id.toString(),
        name: relatedProduct.name,
        image: relatedProduct.image,
        retailPrice: relatedProduct.retailPrice,
        wholesalePrice: relatedProduct.wholesalePrice,
        category: relatedProduct.category,
        unit: relatedProduct.unit,
      },
      1
    );
    setAddedRelated(relatedProduct.id);
    setTimeout(() => setAddedRelated(null), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center py-32">
          <i className="ri-loader-4-line text-5xl text-orange-500 animate-spin"></i>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <i className="ri-error-warning-line text-6xl text-gray-300 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Ürün Bulunamadı</h2>
          <p className="text-gray-600 mb-6">Aradığınız ürün mevcut değil.</p>
          <Link to="/magaza" className="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors whitespace-nowrap">
            Mağazaya Dön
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
            <Link to="/" className="hover:text-orange-500 transition-colors">Ana Sayfa</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <Link to="/magaza" className="hover:text-orange-500 transition-colors">Mağaza</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <Link to={`/kategoriler/${product.categorySlug}`} className="hover:text-orange-500 transition-colors">{product.category}</Link>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <span className="text-gray-800 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Product Image */}
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <div className="w-full h-[500px] flex items-center justify-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <Link
                to={`/kategoriler/${product.categorySlug}`}
                className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-medium hover:bg-orange-200 transition-colors whitespace-nowrap"
              >
                {product.category}
              </Link>
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">{product.description}</p>

            {/* Stock Status */}
            <div className="mb-6">
              {product.stock > 0 ? (
                <div className="flex items-center gap-2 text-green-600">
                  <i className="ri-checkbox-circle-fill text-xl w-5 h-5 flex items-center justify-center"></i>
                  <span className="font-medium">Stokta Mevcut ({product.stock} {product.unit})</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-600">
                  <i className="ri-close-circle-fill text-xl w-5 h-5 flex items-center justify-center"></i>
                  <span className="font-medium">Stokta Yok</span>
                </div>
              )}
            </div>

            {/* Prices */}
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              {showPrices ? (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Perakende Fiyat</p>
                    <p className="text-3xl font-bold text-gray-900">{product.retailPrice} ₺</p>
                    <p className="text-sm text-gray-500 mt-1">/{product.unit}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Toptan Fiyat</p>
                    <p className="text-3xl font-bold text-orange-600">{product.wholesalePrice} ₺</p>
                    <p className="text-sm text-gray-500 mt-1">/{product.unit}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 py-2">
                  <div className="w-10 h-10 flex items-center justify-center bg-orange-100 rounded-lg">
                    <i className="ri-phone-line text-orange-500 text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Fiyat bilgisi için iletişime geçin</p>
                    <p className="text-xs text-gray-500">Fiyatlarımız şu an gizlenmiştir.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Quantity Selector */}
            {product.stock > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Adet</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => handleQuantityChange('decrease')}
                      className="w-12 h-12 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                      disabled={quantity <= 1}
                    >
                      <i className="ri-subtract-line text-xl w-5 h-5 flex items-center justify-center"></i>
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      readOnly
                      className="w-20 h-12 text-center border-x border-gray-300 font-semibold text-lg"
                    />
                    <button
                      onClick={() => handleQuantityChange('increase')}
                      className="w-12 h-12 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                      disabled={quantity >= product.stock}
                    >
                      <i className="ri-add-line text-xl w-5 h-5 flex items-center justify-center"></i>
                    </button>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <i className="ri-shopping-cart-line text-xl w-5 h-5 flex items-center justify-center"></i>
                    {addedToCart ? 'Sepete Eklendi ✓' : 'Sepete Ekle'}
                  </button>
                </div>
              </div>
            )}

            {/* Specs */}
            {product.specs && product.specs.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Teknik Özellikler</h3>
                <div className="space-y-3">
                  {product.specs.map((spec, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <i className="ri-checkbox-circle-line text-orange-500 w-5 h-5 flex items-center justify-center"></i>
                      <span className="text-gray-700">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-gray-100 pt-16">
            <div className="flex items-center justify-between mb-10">
              <div>
                <p className="text-sm font-medium text-orange-500 uppercase tracking-widest mb-1">Benzer Ürünler</p>
                <h2 className="text-3xl font-bold text-gray-900">{product.category} Kategorisinden</h2>
              </div>
              <Link
                to={`/kategoriler/${product.categorySlug}`}
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-orange-500 transition-colors whitespace-nowrap border border-gray-200 px-4 py-2 rounded-lg hover:border-orange-300"
              >
                Tümünü Gör
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/urun/${rel.id}`}
                  className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-orange-200 transition-all duration-300"
                >
                  <div className="relative w-full h-52 bg-gray-50 flex items-center justify-center p-4 overflow-hidden">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    {rel.stock === 0 && (
                      <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                        <span className="text-xs font-semibold text-red-500 bg-red-50 px-2 py-1 rounded-full">Stok Yok</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <span className="text-xs text-orange-500 font-medium">{rel.category}</span>
                    <h3 className="font-semibold text-gray-900 mt-1 mb-3 text-sm leading-snug line-clamp-2 min-h-[2.5rem]">{rel.name}</h3>
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        {showPrices ? (
                          <>
                            <p className="text-xs text-gray-400 line-through">{rel.retailPrice} ₺</p>
                            <p className="text-base font-bold text-orange-600">{rel.wholesalePrice} ₺</p>
                          </>
                        ) : (
                          <p className="text-xs text-gray-400 italic">Fiyat için iletişime geçin</p>
                        )}
                      </div>
                      <button
                        onClick={(e) => handleRelatedAddToCart(e, rel)}
                        disabled={rel.stock === 0}
                        className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer whitespace-nowrap flex-shrink-0 ${
                          addedRelated === rel.id
                            ? 'bg-green-500 text-white scale-95'
                            : rel.stock === 0
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-orange-500 text-white hover:bg-orange-600 hover:scale-105'
                        }`}
                      >
                        <i className={`${addedRelated === rel.id ? 'ri-check-line' : 'ri-shopping-cart-line'} w-4 h-4 flex items-center justify-center`}></i>
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
