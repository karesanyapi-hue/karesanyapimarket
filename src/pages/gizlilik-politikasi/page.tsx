import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

export default function GizlilikPolitikasiPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-16">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-shield-check-line text-4xl"></i>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Gizlilik Politikası</h1>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Kişisel verilerinizin güvenliği bizim için önceliklidir
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Giriş */}
          <div className="mb-16">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 border border-blue-100">
              <p className="text-gray-700 text-lg leading-relaxed">
                KARESAN YAPI MARKET olarak, müşterilerimizin kişisel verilerinin gizliliğine ve güvenliğine 
                büyük önem veriyoruz. Bu gizlilik politikası, web sitemizi ziyaret ettiğinizde veya hizmetlerimizi 
                kullandığınızda kişisel verilerinizin nasıl toplandığını, kullanıldığını, saklandığını ve 
                korunduğunu açıklamaktadır. 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında 
                tüm haklarınız saklıdır.
              </p>
            </div>
          </div>

          {/* Toplanan Veriler */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-database-2-line text-blue-600 mr-3"></i>
              Toplanan Kişisel Veriler
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="ri-user-line text-xl text-blue-600"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Kimlik Bilgileri</h3>
                    <p className="text-gray-700 mb-3">
                      Ad, soyad, T.C. kimlik numarası (fatura için gerekli olması durumunda), doğum tarihi gibi 
                      kimliğinizi tespit etmeye yarayan bilgiler.
                    </p>
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-sm text-blue-800">
                        <strong>Kullanım Amacı:</strong> Üyelik işlemleri, sipariş takibi, fatura düzenleme
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="ri-contacts-line text-xl text-green-600"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">İletişim Bilgileri</h3>
                    <p className="text-gray-700 mb-3">
                      Telefon numarası, e-posta adresi, adres bilgileri gibi sizinle iletişim kurmamızı 
                      sağlayan bilgiler.
                    </p>
                    <div className="bg-green-50 rounded-lg p-3">
                      <p className="text-sm text-green-800">
                        <strong>Kullanım Amacı:</strong> Sipariş bildirimleri, kargo takibi, müşteri hizmetleri
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="ri-shopping-cart-line text-xl text-orange-600"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">İşlem Bilgileri</h3>
                    <p className="text-gray-700 mb-3">
                      Sipariş geçmişi, ödeme bilgileri, sepet içeriği, ürün tercihleri gibi alışveriş 
                      sürecinizle ilgili bilgiler.
                    </p>
                    <div className="bg-orange-50 rounded-lg p-3">
                      <p className="text-sm text-orange-800">
                        <strong>Kullanım Amacı:</strong> Sipariş işleme, ödeme, fatura, iade süreçleri
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <i className="ri-computer-line text-xl text-purple-600"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Teknik Bilgiler</h3>
                    <p className="text-gray-700 mb-3">
                      IP adresi, tarayıcı türü, işletim sistemi, ziyaret edilen sayfalar, tıklama verileri 
                      gibi web sitesi kullanımınıza dair teknik bilgiler.
                    </p>
                    <div className="bg-purple-50 rounded-lg p-3">
                      <p className="text-sm text-purple-800">
                        <strong>Kullanım Amacı:</strong> Site performansı, güvenlik, kullanıcı deneyimi iyileştirme
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Veri Kullanım Amaçları */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-file-list-3-line text-blue-600 mr-3"></i>
              Kişisel Verilerin Kullanım Amaçları
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-100">
                <div className="flex items-center mb-4">
                  <i className="ri-checkbox-circle-line text-2xl text-blue-600 mr-3"></i>
                  <h3 className="text-lg font-bold text-gray-900">Sipariş İşlemleri</h3>
                </div>
                <p className="text-gray-700 text-sm">
                  Siparişlerinizi almak, işlemek, kargoya vermek ve size ulaştırmak için kullanılır.
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-xl border border-green-100">
                <div className="flex items-center mb-4">
                  <i className="ri-checkbox-circle-line text-2xl text-green-600 mr-3"></i>
                  <h3 className="text-lg font-bold text-gray-900">Müşteri Hizmetleri</h3>
                </div>
                <p className="text-gray-700 text-sm">
                  Sorularınızı yanıtlamak, şikayetlerinizi çözmek ve destek sağlamak için kullanılır.
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-xl border border-orange-100">
                <div className="flex items-center mb-4">
                  <i className="ri-checkbox-circle-line text-2xl text-orange-600 mr-3"></i>
                  <h3 className="text-lg font-bold text-gray-900">Ödeme İşlemleri</h3>
                </div>
                <p className="text-gray-700 text-sm">
                  Ödemelerinizi güvenli bir şekilde almak ve fatura düzenlemek için kullanılır.
                </p>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-xl border border-red-100">
                <div className="flex items-center mb-4">
                  <i className="ri-checkbox-circle-line text-2xl text-red-600 mr-3"></i>
                  <h3 className="text-lg font-bold text-gray-900">Yasal Yükümlülükler</h3>
                </div>
                <p className="text-gray-700 text-sm">
                  Vergi, muhasebe ve diğer yasal yükümlülüklerimizi yerine getirmek için kullanılır.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-xl border border-purple-100">
                <div className="flex items-center mb-4">
                  <i className="ri-checkbox-circle-line text-2xl text-purple-600 mr-3"></i>
                  <h3 className="text-lg font-bold text-gray-900">Pazarlama Faaliyetleri</h3>
                </div>
                <p className="text-gray-700 text-sm">
                  Onayınız dahilinde kampanya, indirim ve yeni ürün bilgileri göndermek için kullanılır.
                </p>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-white p-6 rounded-xl border border-yellow-100">
                <div className="flex items-center mb-4">
                  <i className="ri-checkbox-circle-line text-2xl text-yellow-600 mr-3"></i>
                  <h3 className="text-lg font-bold text-gray-900">Site İyileştirme</h3>
                </div>
                <p className="text-gray-700 text-sm">
                  Web sitemizi ve hizmetlerimizi geliştirmek, kullanıcı deneyimini iyileştirmek için kullanılır.
                </p>
              </div>
            </div>
          </div>

          {/* Çerez Politikası */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-cookie-line text-blue-600 mr-3"></i>
              Çerez (Cookie) Politikası
            </h2>
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 border border-gray-200">
              <p className="text-gray-700 mb-6">
                Web sitemiz, kullanıcı deneyimini iyileştirmek ve site performansını analiz etmek amacıyla 
                çerezler kullanmaktadır. Çerezler, tarayıcınız tarafından bilgisayarınızda saklanan küçük 
                metin dosyalarıdır.
              </p>
              
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                    <i className="ri-shield-check-line text-green-600 mr-2"></i>
                    Zorunlu Çerezler
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Web sitesinin düzgün çalışması için gerekli olan çerezlerdir. Oturum yönetimi, güvenlik 
                    ve temel işlevsellik için kullanılır. Bu çerezler devre dışı bırakılamaz.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                    <i className="ri-bar-chart-line text-blue-600 mr-2"></i>
                    Analitik Çerezler
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Ziyaretçilerin siteyi nasıl kullandığını anlamamıza yardımcı olan çerezlerdir. 
                    Google Analytics gibi araçlar kullanılarak anonim istatistikler toplanır.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                    <i className="ri-advertisement-line text-orange-600 mr-2"></i>
                    Pazarlama Çerezleri
                  </h3>
                  <p className="text-gray-700 text-sm">
                    İlgi alanlarınıza uygun reklamlar göstermek için kullanılan çerezlerdir. 
                    Bu çerezleri kabul etmek veya reddetmek tamamen sizin tercihinizdir.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                    <i className="ri-settings-3-line text-purple-600 mr-2"></i>
                    Fonksiyonel Çerezler
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Tercihlerinizi hatırlayan ve kişiselleştirilmiş deneyim sunan çerezlerdir. 
                    Dil seçimi, bölge ayarları gibi bilgileri saklar.
                  </p>
                </div>
              </div>

              <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800">
                  <i className="ri-information-line mr-2"></i>
                  <strong>Not:</strong> Tarayıcı ayarlarınızdan çerezleri yönetebilir, silebilir veya 
                  engelleyebilirsiniz. Ancak bazı çerezleri devre dışı bırakmanız durumunda site 
                  işlevselliği etkilenebilir.
                </p>
              </div>
            </div>
          </div>

          {/* Veri Güvenliği */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-lock-line text-blue-600 mr-3"></i>
              Veri Güvenliği
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-shield-keyhole-line text-2xl text-blue-600"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">SSL Şifreleme</h3>
                <p className="text-gray-700 text-sm">
                  Tüm veri aktarımları SSL/TLS şifreleme teknolojisi ile korunmaktadır. 
                  Bilgileriniz güvenli bir şekilde iletilir.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-server-line text-2xl text-green-600"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Güvenli Sunucular</h3>
                <p className="text-gray-700 text-sm">
                  Verileriniz güvenli sunucularda saklanır ve yetkisiz erişime karşı korunur. 
                  Düzenli güvenlik güncellemeleri yapılır.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                  <i className="ri-user-lock-line text-2xl text-orange-600"></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Erişim Kontrolü</h3>
                <p className="text-gray-700 text-sm">
                  Kişisel verilerinize sadece yetkili personel erişebilir. 
                  Tüm erişimler kayıt altına alınır ve denetlenir.
                </p>
              </div>
            </div>
          </div>

          {/* KVKK Hakları */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-scales-3-line text-blue-600 mr-3"></i>
              KVKK Kapsamındaki Haklarınız
            </h2>
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 border border-blue-100">
              <p className="text-gray-700 mb-6">
                6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca aşağıdaki haklara sahipsiniz:
              </p>
              <div className="space-y-3">
                <div className="flex items-start">
                  <i className="ri-arrow-right-s-line text-blue-600 text-xl mr-2 flex-shrink-0"></i>
                  <p className="text-gray-700">Kişisel verilerinizin işlenip işlenmediğini öğrenme</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-arrow-right-s-line text-blue-600 text-xl mr-2 flex-shrink-0"></i>
                  <p className="text-gray-700">Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-arrow-right-s-line text-blue-600 text-xl mr-2 flex-shrink-0"></i>
                  <p className="text-gray-700">Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-arrow-right-s-line text-blue-600 text-xl mr-2 flex-shrink-0"></i>
                  <p className="text-gray-700">Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-arrow-right-s-line text-blue-600 text-xl mr-2 flex-shrink-0"></i>
                  <p className="text-gray-700">Kişisel verilerin eksik veya yanlış işlenmiş olması halinde bunların düzeltilmesini isteme</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-arrow-right-s-line text-blue-600 text-xl mr-2 flex-shrink-0"></i>
                  <p className="text-gray-700">Kişisel verilerin silinmesini veya yok edilmesini isteme</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-arrow-right-s-line text-blue-600 text-xl mr-2 flex-shrink-0"></i>
                  <p className="text-gray-700">İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme</p>
                </div>
                <div className="flex items-start">
                  <i className="ri-arrow-right-s-line text-blue-600 text-xl mr-2 flex-shrink-0"></i>
                  <p className="text-gray-700">Kişisel verilerin kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</p>
                </div>
              </div>

              <div className="mt-6 bg-white rounded-lg p-5 border border-blue-200">
                <h3 className="font-bold text-gray-900 mb-3">Başvuru Yöntemi</h3>
                <p className="text-gray-700 text-sm mb-3">
                  Yukarıdaki haklarınızı kullanmak için aşağıdaki iletişim kanallarından bize ulaşabilirsiniz:
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-700">
                    <strong>E-posta:</strong> kvkk@karesanyapimarket.com
                  </p>
                  <p className="text-sm text-gray-700">
                    <strong>Posta:</strong> KARESAN YAPI MARKET - KVKK Birimi, İstanbul, Türkiye
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Veri Saklama Süresi */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-time-line text-blue-600 mr-3"></i>
              Veri Saklama Süresi
            </h2>
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <p className="text-gray-700 mb-6">
                Kişisel verileriniz, işlenme amaçları doğrultusunda gerekli olan süre boyunca ve yasal 
                saklama yükümlülüklerimiz çerçevesinde saklanmaktadır:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Sipariş Bilgileri</h3>
                  <p className="text-gray-700 text-sm">
                    Vergi mevzuatı gereği 10 yıl süreyle saklanır.
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">İletişim Bilgileri</h3>
                  <p className="text-gray-700 text-sm">
                    Üyeliğiniz devam ettiği sürece saklanır.
                  </p>
                </div>
                <div className="bg-orange-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Pazarlama İzinleri</h3>
                  <p className="text-gray-700 text-sm">
                    İzninizi geri çekene kadar saklanır.
                  </p>
                </div>
                <div className="bg-purple-50 rounded-lg p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Çerez Verileri</h3>
                  <p className="text-gray-700 text-sm">
                    Çerez türüne göre 1 ay ile 2 yıl arası saklanır.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Politika Güncellemeleri */}
          <div className="mb-16">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-8">
              <div className="flex items-start">
                <i className="ri-alert-line text-3xl text-yellow-600 mr-4 flex-shrink-0"></i>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Politika Güncellemeleri</h3>
                  <p className="text-gray-700 mb-3">
                    Bu gizlilik politikası, yasal düzenlemeler ve iş gereksinimlerimiz doğrultusunda 
                    güncellenebilir. Önemli değişiklikler olduğunda, web sitemizde duyuru yapılacak ve 
                    e-posta ile bilgilendirileceksiniz.
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Son Güncelleme Tarihi:</strong> 15 Ocak 2025
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* İletişim */}
          <div>
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white">
              <div className="text-center">
                <i className="ri-question-line text-5xl mb-4"></i>
                <h2 className="text-3xl font-bold mb-4">Sorularınız mı Var?</h2>
                <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                  Gizlilik politikamız hakkında herhangi bir sorunuz varsa, bizimle iletişime geçmekten 
                  çekinmeyin.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link 
                    to="/iletisim"
                    className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors whitespace-nowrap"
                  >
                    <i className="ri-mail-line mr-2"></i>
                    İletişime Geçin
                  </Link>
                  <a 
                    href="mailto:kvkk@karesanyapimarket.com"
                    className="bg-blue-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-600 transition-colors whitespace-nowrap"
                  >
                    <i className="ri-mail-send-line mr-2"></i>
                    kvkk@karesanyapimarket.com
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