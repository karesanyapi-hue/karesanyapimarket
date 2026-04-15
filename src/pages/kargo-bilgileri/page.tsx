import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import { usePageContents } from '../../hooks/usePageContents';

interface ShippingInfo {
  freeShippingThreshold: string;
  shippingCompanies: Array<{
    name: string;
    description: string;
    color: string;
  }>;
  deliveryTimes: Array<{
    region: string;
    time: string;
    cost: string;
  }>;
  importantNotes: Array<{
    title: string;
    description: string;
    icon: string;
    color: string;
  }>;
}

export default function KargoBilgileriPage() {
  const defaultShippingInfo: ShippingInfo = {
    freeShippingThreshold: '500 TL',
    shippingCompanies: [
      { name: 'Aras Kargo', description: 'Türkiye\'nin her yerine hızlı teslimat', color: 'blue' },
      { name: 'Yurtiçi Kargo', description: 'Güvenilir ve ekonomik çözümler', color: 'orange' },
      { name: 'MNG Kargo', description: 'Hızlı ve güvenli teslimat garantisi', color: 'red' },
    ],
    deliveryTimes: [
      { region: 'İstanbul (Avrupa)', time: '1-2 İş Günü', cost: 'Ücretsiz' },
      { region: 'İstanbul (Anadolu)', time: '1-2 İş Günü', cost: 'Ücretsiz' },
      { region: 'Marmara Bölgesi', time: '2-3 İş Günü', cost: '₺50' },
      { region: 'Ege Bölgesi', time: '2-4 İş Günü', cost: '₺60' },
      { region: 'Akdeniz Bölgesi', time: '3-4 İş Günü', cost: '₺70' },
      { region: 'İç Anadolu Bölgesi', time: '3-5 İş Günü', cost: '₺75' },
      { region: 'Karadeniz Bölgesi', time: '3-5 İş Günü', cost: '₺80' },
      { region: 'Doğu Anadolu Bölgesi', time: '4-6 İş Günü', cost: '₺90' },
      { region: 'Güneydoğu Anadolu Bölgesi', time: '4-6 İş Günü', cost: '₺90' },
    ],
    importantNotes: [
      {
        title: 'Teslimat Süreleri',
        description: 'Belirtilen teslimat süreleri, siparişin kargoya verildiği tarihten itibaren geçerlidir. Hafta sonları ve resmi tatil günleri teslimat süresine dahil değildir.',
        icon: 'ri-alert-line',
        color: 'yellow',
      },
      {
        title: 'Güvenli Teslimat',
        description: 'Tüm ürünleriniz özenle paketlenir ve hasarsız teslim garantisi ile gönderilir. Hasarlı ürün teslim almayınız.',
        icon: 'ri-shield-check-line',
        color: 'blue',
      },
      {
        title: 'İletişim',
        description: 'Kargo ile ilgili herhangi bir sorun yaşarsanız, müşteri hizmetlerimizle iletişime geçebilirsiniz. Size en kısa sürede yardımcı olacağız.',
        icon: 'ri-phone-line',
        color: 'orange',
      },
      {
        title: 'Hızlı Kargolama',
        description: 'Saat 14:00\'a kadar verilen siparişler aynı gün kargoya verilir. Stokta olmayan ürünler için tedarik süresi eklenir.',
        icon: 'ri-calendar-check-line',
        color: 'green',
      },
    ],
  };

  const { content: shippingInfoContent, loading: shippingLoading } = usePageContents('shipping_info');
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>(defaultShippingInfo);

  useEffect(() => {
    if (!shippingLoading && shippingInfoContent) {
      setShippingInfo(shippingInfoContent);
    }
  }, [shippingInfoContent, shippingLoading]);

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string; border: string; text: string; icon: string }> = {
      blue: { bg: 'from-blue-50 to-white', border: 'border-blue-100', text: 'text-blue-600', icon: 'bg-blue-600' },
      orange: { bg: 'from-orange-50 to-white', border: 'border-orange-100', text: 'text-orange-600', icon: 'bg-orange-600' },
      red: { bg: 'from-red-50 to-white', border: 'border-red-100', text: 'text-red-600', icon: 'bg-red-600' },
      yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-600', icon: 'text-yellow-600' },
      green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-600', icon: 'text-green-600' },
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-16">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-truck-line text-4xl"></i>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Kargo Bilgileri</h1>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Siparişleriniz hızlı ve güvenli bir şekilde adresinize teslim edilir
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Kargo Firmaları */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-building-line text-blue-600 mr-3"></i>
              Çalıştığımız Kargo Firmaları
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {shippingInfo.shippingCompanies.map((company, index) => {
                const colors = getColorClasses(company.color);
                return (
                  <div key={index} className={`bg-gradient-to-br ${colors.bg} p-6 rounded-xl border ${colors.border} hover:shadow-lg transition-all duration-300`}>
                    <div className={`w-16 h-16 ${colors.icon} rounded-full flex items-center justify-center mb-4`}>
                      <i className="ri-truck-line text-2xl text-white"></i>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{company.name}</h3>
                    <p className="text-gray-600">{company.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Teslimat Süreleri */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-time-line text-blue-600 mr-3"></i>
              Teslimat Süreleri
            </h2>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Bölge</th>
                      <th className="px-6 py-4 text-left font-semibold">Teslimat Süresi</th>
                      <th className="px-6 py-4 text-left font-semibold">Kargo Ücreti</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {shippingInfo.deliveryTimes.map((delivery, index) => (
                      <tr key={index} className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-4 text-gray-900 font-medium">{delivery.region}</td>
                        <td className="px-6 py-4 text-gray-700">{delivery.time}</td>
                        <td className={`px-6 py-4 font-semibold ${delivery.cost === 'Ücretsiz' ? 'text-green-600' : 'text-gray-700'}`}>
                          {delivery.cost}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Ücretsiz Kargo */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-white">
              <div className="flex items-center justify-between flex-wrap gap-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-6">
                    <i className="ri-gift-line text-3xl"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Ücretsiz Kargo Fırsatı!</h3>
                    <p className="text-green-100 text-lg">{shippingInfo.freeShippingThreshold} ve üzeri alışverişlerinizde kargo bedava</p>
                  </div>
                </div>
                <Link 
                  to="/magaza"
                  className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-green-50 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Alışverişe Başla
                </Link>
              </div>
            </div>
          </div>

          {/* Sipariş Takibi */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-map-pin-line text-blue-600 mr-3"></i>
              Sipariş Takibi
            </h2>
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 border border-blue-100">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Kargo Takip Numarası</h3>
                  <p className="text-gray-700 mb-4">
                    Siparişiniz kargoya verildikten sonra, e-posta adresinize kargo takip numarası gönderilecektir. 
                    Bu numara ile kargo firmasının web sitesinden veya mobil uygulamasından siparişinizin konumunu 
                    anlık olarak takip edebilirsiniz.
                  </p>
                  <div className="bg-white p-4 rounded-lg border border-blue-200">
                    <p className="text-sm text-gray-600 mb-2">Örnek Takip Numarası:</p>
                    <p className="text-lg font-mono font-bold text-blue-600">1234567890123</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Takip Adımları</h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                        1
                      </div>
                      <p className="text-gray-700 pt-1">E-postanızı kontrol edin ve takip numarasını bulun</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                        2
                      </div>
                      <p className="text-gray-700 pt-1">Kargo firmasının web sitesine gidin</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                        3
                      </div>
                      <p className="text-gray-700 pt-1">Takip numarasını girin ve sorgulayın</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                        4
                      </div>
                      <p className="text-gray-700 pt-1">Kargonuzun anlık konumunu görüntüleyin</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Önemli Notlar */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="ri-information-line text-blue-600 mr-3"></i>
              Önemli Notlar
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {shippingInfo.importantNotes.map((note, index) => {
                const colors = getColorClasses(note.color);
                return (
                  <div key={index} className={`${colors.bg} border ${colors.border} rounded-xl p-6`}>
                    <div className="flex items-start">
                      <i className={`${note.icon} text-2xl ${colors.icon} mr-4 flex-shrink-0`}></i>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">{note.title}</h3>
                        <p className="text-gray-700 text-sm">{note.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}