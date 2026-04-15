import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import { products } from '../../mocks/products';
import { usePageContents } from '../../hooks/usePageContents';

export default function HakkimizdaPage() {
  const { content: aboutContent, loading: aboutLoading } = usePageContents('about_content');
  const { content: whyUsCards, loading: whyUsLoading } = usePageContents('whyus_cards');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Default values
  const defaultAboutContent = {
    companyName: 'KARESAN GAYRİMENKUL TEKNİK İNŞAAT YAPI TAAHHÜTLER SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
    taxNumber: 'Eklenecek',
    companyType: 'Limited Şirketi (Ltd. Şti.)',
    businessArea: 'Gayrimenkul, Teknik İnşaat, Yapı Taahhüt, Sanayi ve Ticaret'
  };

  const defaultWhyUsCards = [
    { icon: 'ri-shopping-bag-3-line', title: 'Geniş Ürün Yelpazesi', description: 'İnşaat, hırdavat, nalburiye ve boya kategorilerinde binlerce ürün seçeneği sunuyoruz.' },
    { icon: 'ri-price-tag-3-line', title: 'Toptan ve Perakende Satış', description: 'Hem bireysel müşterilerimize hem de kurumsal firmalarımıza özel fiyat avantajları sağlıyoruz.' },
    { icon: 'ri-shield-check-line', title: 'Güvenilir Alışveriş', description: 'Orijinal ve kaliteli ürünler, güvenli ödeme sistemi ve müşteri memnuniyeti garantisi.' },
    { icon: 'ri-money-dollar-circle-line', title: 'Uygun Fiyat', description: 'Kaliteden ödün vermeden en uygun fiyatlarla hizmet veriyoruz.' },
    { icon: 'ri-rocket-line', title: 'Hızlı Kargo', description: 'Siparişleriniz özenle paketlenir ve hızlı kargo ile adresinize teslim edilir.' },
    { icon: 'ri-customer-service-2-line', title: 'Profesyonel Destek', description: 'Uzman ekibimiz her zaman yanınızda, sorularınıza hızlı çözümler sunuyoruz.' },
  ];

  const about = aboutLoading ? defaultAboutContent : (aboutContent || defaultAboutContent);
  const whyUs = whyUsLoading ? defaultWhyUsCards : (whyUsCards || defaultWhyUsCards);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <div className="relative text-white pt-0 pb-0 overflow-hidden" style={{ minHeight: '480px' }}>
        {/* Arka Plan Görseli - Şirket Binası */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="https://readdy.ai/api/search-image?query=modern%20corporate%20headquarters%20building%20exterior%20architecture%20glass%20facade%20professional%20office%20building%20urban%20setting%20daytime%20clear%20sky%20impressive%20grand%20entrance%20wide%20angle%20architectural%20photography%20warm%20sunlight%20reflecting%20on%20glass%20panels%20steel%20structure%20contemporary%20design&width=1440&height=600&seq=hakkimizda-bina-001&orientation=landscape"
            alt="KARE YAPI Genel Merkez Binası"
            className="w-full h-full object-cover object-top"
          />
          {/* Koyu Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
        </div>

        {/* İçerik */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4" style={{ minHeight: '480px' }}>
          {/* Şirket Logosu / İsim */}
          <div className="mb-4">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-3 mb-6">
              <div className="w-10 h-10 flex items-center justify-center bg-[#E85D04] rounded-xl">
                <i className="ri-building-2-line text-white text-xl"></i>
              </div>
              <span className="text-white/90 font-semibold text-sm tracking-widest uppercase">Genel Merkez</span>
            </div>
          </div>

          {/* Ana Başlık - Binanın Üstüne Yazı */}
          <h1 className="text-6xl md:text-8xl font-black text-white mb-3 tracking-tight drop-shadow-2xl" style={{ textShadow: '0 4px 24px rgba(0,0,0,0.7)' }}>
            KARE YAPI
          </h1>
          <div className="w-24 h-1.5 bg-[#E85D04] rounded-full mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-white/90 font-medium mb-2 drop-shadow-lg">
            İnşaat ve Yapı Sektöründe
          </p>
          <p className="text-lg text-white/80 drop-shadow-lg">
            Güvenilir Çözüm Ortağınız
          </p>

          {/* Alt Bilgi Rozetleri */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            {[
              { icon: 'ri-map-pin-line', text: 'Küçükçekmece / İstanbul' },
              { icon: 'ri-calendar-line', text: '15+ Yıllık Deneyim' },
              { icon: 'ri-shield-check-line', text: 'Kalite Garantili' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2.5">
                <i className={`${item.icon} text-[#E85D04] text-base`}></i>
                <span className="text-white text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Company Introduction */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">KARESAN YAPI MARKET</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                KARESAN YAPI MARKET, inşaat, hırdavat ve nalburiye sektöründe dayanıklı, kaliteli ürünler ve uygun fiyatlarla hizmet veren güvenilir bir yapı marketidir. Profesyonel ustalar, inşaat firmaları ve bireysel müşteriler için geniş ürün yelpazesi sunmaktadır.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-[#F8F9FA] to-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 flex items-center justify-center bg-[#E85D04] text-white rounded-xl mb-4">
                  <i className="ri-compass-3-line text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Misyonumuz</h3>
                <p className="text-gray-700 leading-relaxed">
                  Müşterilerimize kaliteli, güvenilir ve uygun fiyatlı yapı malzemeleri sunarak inşaat ve tadilat projelerinde en doğru çözüm ortağı olmak.
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#F8F9FA] to-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 flex items-center justify-center bg-[#023E8A] text-white rounded-xl mb-4">
                  <i className="ri-eye-line text-2xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Vizyonumuz</h3>
                <p className="text-gray-700 leading-relaxed">
                  Yapı market sektöründe yenilikçi, kaliteli hizmet ve müşteri memnuniyeti ile öne çıkan lider bir marka olmak.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ana Şirket Bilgileri */}
      <div className="py-12 bg-gradient-to-br from-[#F0F4FF] to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-[#023E8A] font-semibold text-sm uppercase tracking-widest">Kurumsal Kimlik</span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Ana Şirket Bilgileri</h2>
            </div>

            <div className="bg-white rounded-2xl border border-[#023E8A]/10 shadow-md overflow-hidden">
              {/* Şirket Adı Başlık */}
              <div className="bg-gradient-to-r from-[#023E8A] to-[#0466C8] px-8 py-6 flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-xl flex-shrink-0">
                  <i className="ri-building-2-line text-white text-2xl"></i>
                </div>
                <div>
                  <p className="text-white/70 text-xs uppercase tracking-widest mb-1">Tescilli Ticaret Unvanı</p>
                  <h3 className="text-white font-bold text-base md:text-lg leading-snug">
                    {about.companyName}
                  </h3>
                </div>
              </div>

              {/* Detay Satırları */}
              <div className="divide-y divide-gray-100">
                {/* Vergi Kimlik No */}
                <div className="flex items-center gap-4 px-8 py-5 hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#E85D04]/10 rounded-lg flex-shrink-0">
                    <i className="ri-file-list-3-line text-[#E85D04] text-xl"></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">Vergi Kimlik No</p>
                    <p className="text-gray-400 font-medium text-base italic">{about.taxNumber}</p>
                  </div>
                </div>

                {/* Şirket Türü */}
                <div className="flex items-center gap-4 px-8 py-5 hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#023E8A]/10 rounded-lg flex-shrink-0">
                    <i className="ri-briefcase-4-line text-[#023E8A] text-xl"></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">Şirket Türü</p>
                    <p className="text-gray-900 font-semibold text-base">{about.companyType}</p>
                  </div>
                </div>

                {/* Faaliyet Alanı */}
                <div className="flex items-center gap-4 px-8 py-5 hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#E85D04]/10 rounded-lg flex-shrink-0">
                    <i className="ri-tools-line text-[#E85D04] text-xl"></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">Faaliyet Alanı</p>
                    <p className="text-gray-900 font-semibold text-base">{about.businessArea}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-br from-[#F8F9FA] to-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { icon: 'ri-box-3-line', value: '350+', label: 'Ürün Çeşidi' },
              { icon: 'ri-award-line', value: '15+', label: 'Yıllık Deneyim' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-white text-[#E85D04] rounded-2xl shadow-md mx-auto mb-4">
                  <i className={`${stat.icon} text-3xl`}></i>
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Us Section */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Neden KARESAN?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sektördeki deneyimimiz ve müşteri odaklı yaklaşımımızla fark yaratıyoruz
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#E85D04]/20 transition-all group">
                <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-br from-[#E85D04] to-[#DC2F02] text-white rounded-xl mb-4 group-hover:scale-110 transition-transform">
                  <i className={`${value.icon} text-2xl`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team / Contact Image Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#E85D04] font-semibold text-sm uppercase tracking-widest">Ekibimiz</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">Deneyimli ve Uzman Kadro</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                KARESAN YAPI MARKET olarak, alanında uzman ekibimizle müşterilerimize en iyi hizmeti sunmayı hedefliyoruz. Ürün seçiminden teslimat sürecine kadar her aşamada yanınızdayız.
              </p>
              <ul className="space-y-3">
                {[
                  'Sektörde 15+ yıllık deneyim',
                  'Uzman ürün danışmanlığı',
                  'Hızlı ve güvenilir teslimat',
                  'Satış sonrası destek hizmeti',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <div className="w-6 h-6 flex items-center justify-center bg-[#E85D04] rounded-full flex-shrink-0">
                      <i className="ri-check-line text-white text-xs"></i>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl h-80">
              <img
                src="https://readdy.ai/api/search-image?query=professional%20hardware%20store%20team%20employees%20working%20in%20organized%20warehouse%20with%20building%20materials%20shelves%20bright%20clean%20modern%20interior%20professional%20staff%20uniforms%20smiling%20customer%20service&width=700&height=500&seq=about-team-001&orientation=landscape"
                alt="KARESAN YAPI MARKET Ekibi"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-[#023E8A] via-[#0353A4] to-[#0466C8] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Projeleriniz İçin Yanınızdayız</h2>
            <p className="text-lg text-white/90 mb-8">
              İnşaat, tadilat veya onarım projeleriniz için ihtiyacınız olan tüm malzemeleri KARESAN YAPI MARKET&apos;te bulabilirsiniz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/magaza" className="inline-flex items-center justify-center gap-2 bg-[#E85D04] hover:bg-[#DC2F02] text-white px-8 py-4 rounded-xl font-semibold transition-colors whitespace-nowrap cursor-pointer">
                <i className="ri-shopping-bag-3-line text-xl"></i>
                Ürünleri İncele
              </Link>
              <Link to="/iletisim" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#023E8A] px-8 py-4 rounded-xl font-semibold transition-colors whitespace-nowrap cursor-pointer">
                <i className="ri-customer-service-2-line text-xl"></i>
                Bize Ulaşın
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}