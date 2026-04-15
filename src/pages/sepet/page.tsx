import { useCart } from '../../hooks/useCart';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';
import { useNavigate, Link } from 'react-router-dom';

const FREE_SHIPPING_LIMIT = 3000;
const SHIPPING_COST = 150;

export default function Sepet() {
  const { cart, updateQuantity, removeFromCart, clearCart, getTotal } = useCart();
  const { settings } = useSiteSettings();
  const navigate = useNavigate();

  const subtotal = getTotal();
  const shippingCost = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;
  const grandTotal = subtotal + shippingCost;
  const remainingForFreeShipping = FREE_SHIPPING_LIMIT - subtotal;

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (isNaN(newQuantity) || newQuantity < 1) return;
    updateQuantity(id, newQuantity);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = 'https://readdy.ai/api/search-image?query=construction%20materials%20product%20placeholder%20simple%20white%20background%20professional%20photography%20high%20quality%20centered%20composition&width=200&height=200&seq=fallback-product-image&orientation=squarish';
  };

  if (cart.length === 0) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 pt-24 pb-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center py-20">
              <div className="w-32 h-32 flex items-center justify-center mx-auto mb-6 bg-gray-100 rounded-full">
                <i className="ri-shopping-cart-line text-6xl text-gray-400"></i>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Sepetiniz Boş</h2>
              <p className="text-gray-600 mb-8">Henüz sepetinize ürün eklemediniz.</p>
              <Button onClick={() => navigate('/magaza')}>
                Alışverişe Başla
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link to="/" className="hover:text-[#E85D04] transition-colors">Ana Sayfa</Link>
            <i className="ri-arrow-right-s-line"></i>
            <span className="text-gray-800 font-medium">Sepetim</span>
          </div>

          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Alışveriş Sepeti
              <span className="ml-3 text-lg font-normal text-gray-500">({cart.reduce((s, i) => s + i.quantity, 0)} ürün)</span>
            </h1>
            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-600 font-medium flex items-center gap-2 transition-colors cursor-pointer text-sm"
            >
              <i className="ri-delete-bin-line"></i>
              Sepeti Temizle
            </button>
          </div>

          {/* Ücretsiz kargo bilgi bandı */}
          {settings.showPrices && subtotal < FREE_SHIPPING_LIMIT && (
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6 flex items-center gap-3">
              <i className="ri-truck-line text-[#E85D04] text-2xl w-6 h-6 flex items-center justify-center"></i>
              <div className="flex-1">
                <p className="text-sm text-gray-700">
                  Ücretsiz kargo için <strong className="text-[#E85D04]">{remainingForFreeShipping.toFixed(2)} ₺</strong> daha alışveriş yapın!
                </p>
                <div className="mt-2 h-2 bg-orange-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#E85D04] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((subtotal / FREE_SHIPPING_LIMIT) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
              <span className="text-xs text-gray-500 whitespace-nowrap">{((subtotal / FREE_SHIPPING_LIMIT) * 100).toFixed(0)}%</span>
            </div>
          )}
          {settings.showPrices && subtotal >= FREE_SHIPPING_LIMIT && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3">
              <i className="ri-truck-line text-green-600 text-2xl w-6 h-6 flex items-center justify-center"></i>
              <p className="text-sm text-green-700 font-medium">🎉 Tebrikler! Ücretsiz kargo hakkı kazandınız.</p>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Ürün Listesi */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                {cart.map((item, index) => (
                  <div
                    key={item.id}
                    className={`flex gap-4 p-5 hover:bg-gray-50 transition-colors ${index < cart.length - 1 ? 'border-b border-gray-100' : ''}`}
                  >
                    <Link to={`/urun/${item.id}`} className="shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={handleImageError}
                        className="w-24 h-24 object-cover rounded-lg border border-gray-100"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/urun/${item.id}`} className="font-semibold text-gray-800 hover:text-[#023E8A] transition-colors line-clamp-2 block mb-1">
                        {item.name}
                      </Link>
                      <p className="text-xs text-gray-400 mb-3">{item.category}</p>
                      <div className="flex items-center gap-3 flex-wrap">
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer text-gray-600"
                          >
                            <i className="ri-subtract-line"></i>
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              if (!isNaN(val)) handleQuantityChange(item.id, val);
                            }}
                            className="w-12 h-9 text-center border-x border-gray-200 focus:outline-none text-sm font-medium"
                            min="1"
                          />
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer text-gray-600"
                          >
                            <i className="ri-add-line"></i>
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-400 hover:text-red-600 transition-colors cursor-pointer flex items-center gap-1 text-sm"
                        >
                          <i className="ri-delete-bin-line"></i>
                          <span className="hidden sm:inline">Kaldır</span>
                        </button>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      {settings.showPrices ? (
                        <>
                          <div className="text-lg font-bold text-[#023E8A]">
                            {(item.wholesalePrice * item.quantity).toFixed(2)} ₺
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            {item.wholesalePrice.toFixed(2)} ₺ / {item.unit || 'adet'}
                          </div>
                        </>
                      ) : (
                        <div className="text-xs text-gray-500 italic max-w-[120px] text-right leading-tight">
                          Fiyat için iletişime geçin
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Alışverişe devam */}
              <div className="mt-4">
                <Link
                  to="/magaza"
                  className="inline-flex items-center gap-2 text-sm text-[#023E8A] hover:text-[#E85D04] font-medium transition-colors cursor-pointer"
                >
                  <i className="ri-arrow-left-line"></i>
                  Alışverişe Devam Et
                </Link>
              </div>
            </div>

            {/* Sipariş Özeti */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Sipariş Özeti</h2>

                {settings.showPrices ? (
                  <>
                    <div className="space-y-3 mb-4 pb-4 border-b border-gray-100">
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Ara Toplam</span>
                        <span className="font-medium text-gray-800">{subtotal.toFixed(2)} ₺</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Kargo</span>
                        {shippingCost === 0 ? (
                          <span className="text-green-600 font-semibold">Ücretsiz</span>
                        ) : (
                          <span className="font-medium text-gray-800">{shippingCost.toFixed(2)} ₺</span>
                        )}
                      </div>
                      {shippingCost > 0 && (
                        <div className="text-xs text-gray-400 bg-gray-50 rounded-lg p-2">
                          <i className="ri-information-line mr-1"></i>
                          {FREE_SHIPPING_LIMIT} ₺ ve üzeri siparişlerde kargo ücretsiz
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between text-xl font-bold text-gray-800 mb-6">
                      <span>Toplam</span>
                      <span className="text-[#023E8A]">{grandTotal.toFixed(2)} ₺</span>
                    </div>
                  </>
                ) : (
                  <div className="mb-6 pb-4 border-b border-gray-100">
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
                      <i className="ri-price-tag-3-line text-[#E85D04] text-2xl mb-2 block"></i>
                      <p className="text-sm text-gray-600 font-medium">Fiyat bilgisi için bizimle iletişime geçin.</p>
                      <Link to="/iletisim" className="inline-block mt-2 text-xs text-[#E85D04] font-semibold hover:underline cursor-pointer">
                        İletişime Geç →
                      </Link>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => navigate('/odeme')}
                  className="w-full bg-[#E85D04] hover:bg-[#E85D04]/90 text-white py-3.5 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap mb-3"
                >
                  <i className="ri-lock-line"></i>
                  Siparişi Tamamla
                </button>

                <div className="mt-5 pt-5 border-t border-gray-100 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <div className="w-8 h-8 flex items-center justify-center bg-green-50 rounded-full shrink-0">
                      <i className="ri-shield-check-line text-green-600"></i>
                    </div>
                    <span>Güvenli SSL şifreli ödeme</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <div className="w-8 h-8 flex items-center justify-center bg-orange-50 rounded-full shrink-0">
                      <i className="ri-refresh-line text-[#E85D04]"></i>
                    </div>
                    <span>Kolay iade &amp; değişim</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <div className="w-8 h-8 flex items-center justify-center bg-blue-50 rounded-full shrink-0">
                      <i className="ri-customer-service-line text-[#023E8A]"></i>
                    </div>
                    <span>7/24 müşteri desteği</span>
                  </div>
                </div>

                {/* Ödeme yöntemleri */}
                <div className="mt-5 pt-5 border-t border-gray-100">
                  <p className="text-xs text-gray-400 mb-3 text-center">Kabul edilen ödeme yöntemleri</p>
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    <span className="bg-[#1A1F71] text-white text-[10px] font-bold px-2 py-1 rounded" style={{ fontFamily: 'serif', letterSpacing: '1px' }}>VISA</span>
                    <span className="inline-flex items-center gap-0.5">
                      <span className="w-5 h-5 rounded-full bg-red-500 inline-block"></span>
                      <span className="w-5 h-5 rounded-full bg-yellow-400 inline-block -ml-2"></span>
                    </span>
                    <span className="bg-[#003087] text-white text-[10px] font-bold px-2 py-1 rounded">TROY</span>
                    <span className="bg-gray-100 text-gray-600 text-[10px] font-semibold px-2 py-1 rounded flex items-center gap-1">
                      <i className="ri-bank-line text-xs"></i> Havale
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
