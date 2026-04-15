import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

export default function IadePolitikasiPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-16">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-arrow-go-back-line text-4xl"></i>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">İade Politikası</h1>
              <p className="text-xl text-orange-100 max-w-2xl mx-auto">
                Müşteri memnuniyeti önceliğimizdir. İade süreciniz hızlı ve kolaydır.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* İade Koşulları */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-file-list-3-line text-orange-600 mr-3"></i>
              İade Koşulları
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-xl border border-orange-100 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-calendar-line text-xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">14 Gün İade Hakkı</h3>
                <p className="text-gray-700">
                  Ürünü teslim aldığınız tarihten itibaren 14 gün içerisinde herhangi bir gerekçe göstermeksizin 
                  iade edebilirsiniz.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-100 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-box-3-line text-xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Orijinal Ambalaj</h3>
                <p className="text-gray-700">
                  İade edilecek ürünün orijinal ambalajında, kullanılmamış ve hasarsız olması gerekmektedir. 
                  Ürün etiketi sökülmemiş olmalıdır.
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-xl border border-green-100 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-file-text-line text-xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Fatura ve Belgeler</h3>
                <p className="text-gray-700">
                  İade işlemi için fatura ve sevk irsaliyesi gibi belgelerin eksiksiz olması zorunludur. 
                  Belgeler olmadan iade kabul edilmez.
                </p>
              </div>
              <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-xl border border-red-100 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-shield-check-line text-xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Ürün Durumu</h3>
                <p className="text-gray-700">
                  Ürün kullanılmamış, denenmemiş ve satılabilir durumda olmalıdır. Hasarlı veya eksik ürünler 
                  iade kabul edilmez.
                </p>
              </div>
            </div>
          </div>

          {/* İade Süreci */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-route-line text-orange-600 mr-3"></i>
              İade Süreci Adımları
            </h2>
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 border border-gray-200">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0 font-bold text-lg">
                    1
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">İade Talebinde Bulunun</h3>
                    <p className="text-gray-700">
                      Müşteri hizmetlerimizi arayarak veya e-posta göndererek iade talebinde bulunun. 
                      Sipariş numaranızı ve iade sebebinizi belirtin.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-4">
                      <a href="tel:+902121234567" className="text-orange-600 hover:text-orange-700 font-semibold flex items-center">
                        <i className="ri-phone-line mr-2"></i>
                        0212 123 45 67
                      </a>
                      <a href="mailto:iade@karesanyapimarket.com" className="text-orange-600 hover:text-orange-700 font-semibold flex items-center">
                        <i className="ri-mail-line mr-2"></i>
                        iade@karesanyapimarket.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6"></div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0 font-bold text-lg">
                    2
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">İade Onayı Alın</h3>
                    <p className="text-gray-700">
                      İade talebiniz değerlendirildikten sonra, 24 saat içerisinde size iade onayı ve 
                      iade kargo kodu gönderilecektir.
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6"></div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0 font-bold text-lg">
                    3
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Ürünü Kargolayın</h3>
                    <p className="text-gray-700">
                      Ürünü orijinal ambalajında, fatura ve belgelerle birlikte kargo firmasına teslim edin. 
                      İade kargo ücreti tarafımızca karşılanacaktır.
                    </p>
                    <div className="mt-3 bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-800 font-semibold">
                        <i className="ri-information-line mr-2"></i>
                        İade kargo kodunu kargo firmasına göstermeniz yeterlidir.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6"></div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0 font-bold text-lg">
                    4
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Ürün Kontrolü</h3>
                    <p className="text-gray-700">
                      İade edilen ürün depomuzda kontrol edilir. Ürünün iade koşullarına uygun olduğu 
                      tespit edildiğinde iade işlemi onaylanır.
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6"></div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0 font-bold text-lg">
                    5
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Para İadesi</h3>
                    <p className="text-gray-700">
                      İade onayından sonra, ödeme yaptığınız yönteme göre 5-10 iş günü içerisinde 
                      para iadesi yapılır.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* İade Edilemeyen Ürünler */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-close-circle-line text-red-600 mr-3"></i>
              İade Edilemeyen Ürünler
            </h2>
            <div className="bg-red-50 border border-red-200 rounded-xl p-8">
              <p className="text-gray-700 mb-6">
                Aşağıdaki durumlarda ürünler iade kabul edilmemektedir:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <i className="ri-close-line text-red-600 text-xl mr-3 flex-shrink-0 mt-1"></i>
                  <p className="text-gray-700">Ambalajı açılmış veya hasarlı ürünler</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-close-line text-red-600 text-xl mr-3 flex-shrink-0 mt-1"></i>
                  <p className="text-gray-700">Kullanılmış veya denenmiş ürünler</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-close-line text-red-600 text-xl mr-3 flex-shrink-0 mt-1"></i>
                  <p className="text-gray-700">Özel sipariş üzerine üretilen ürünler</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-close-line text-red-600 text-xl mr-3 flex-shrink-0 mt-1"></i>
                  <p className="text-gray-700">Hijyen açısından uygun olmayan ürünler</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-close-line text-red-600 text-xl mr-3 flex-shrink-0 mt-1"></i>
                  <p className="text-gray-700">Kesilen, kesilmiş veya ölçüye göre hazırlanan ürünler</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-close-line text-red-600 text-xl mr-3 flex-shrink-0 mt-1"></i>
                  <p className="text-gray-700">İndirimli veya kampanyalı ürünler (belirtilmişse)</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-close-line text-red-600 text-xl mr-3 flex-shrink-0 mt-1"></i>
                  <p className="text-gray-700">Elektrikli ürünlerde garanti bandı sökülmüşse</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-close-line text-red-600 text-xl mr-3 flex-shrink-0 mt-1"></i>
                  <p className="text-gray-700">14 günlük iade süresini geçmiş ürünler</p>
                </div>
              </div>
            </div>
          </div>

          {/* Para İadesi Süreci */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-money-dollar-circle-line text-green-600 mr-3"></i>
              Para İadesi Süreci
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-bank-card-line text-2xl text-blue-600"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Kredi Kartı</h3>
                <p className="text-gray-700 text-sm mb-3">
                  Kredi kartı ile yapılan ödemelerde, iade tutarı 5-7 iş günü içerisinde kartınıza yansır.
                </p>
                <p className="text-xs text-gray-500">
                  Banka işlem süreleri değişiklik gösterebilir.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-bank-line text-2xl text-green-600"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Banka Havalesi</h3>
                <p className="text-gray-700 text-sm mb-3">
                  Havale/EFT ile yapılan ödemelerde, belirttiğiniz hesaba 3-5 iş günü içinde iade yapılır.
                </p>
                <p className="text-xs text-gray-500">
                  IBAN bilgilerinizi eksiksiz bildirmeniz gerekmektedir.
                </p>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-wallet-line text-2xl text-orange-600"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Nakit Ödeme</h3>
                <p className="text-gray-700 text-sm mb-3">
                  Kapıda ödeme ile alınan siparişlerde, iade tutarı hesabınıza havale olarak gönderilir.
                </p>
                <p className="text-xs text-gray-500">
                  İşlem süresi 5-10 iş günüdür.
                </p>
              </div>
            </div>
          </div>

          {/* Yardım ve Destek */}
          <div>
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white">
              <div className="text-center">
                <i className="ri-customer-service-2-line text-5xl mb-4"></i>
                <h2 className="text-3xl font-bold mb-4">Yardıma mı İhtiyacınız Var?</h2>
                <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                  İade süreciniz ile ilgili herhangi bir sorunuz varsa, müşteri hizmetlerimiz size yardımcı olmaktan 
                  mutluluk duyar.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link 
                    to="/iletisim"
                    className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors whitespace-nowrap"
                  >
                    <i className="ri-mail-line mr-2"></i>
                    Bize Ulaşın
                  </Link>
                  <a 
                    href="tel:+902121234567"
                    className="bg-blue-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-600 transition-colors whitespace-nowrap"
                  >
                    <i className="ri-phone-line mr-2"></i>
                    0212 123 45 67
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}