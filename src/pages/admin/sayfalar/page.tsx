import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminGuard from '../../../components/feature/AdminGuard';
import { usePageContents } from '../../../hooks/usePageContents';

interface HeroSlide {
  image: string;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  desc: string;
  accent: string;
}

interface WhyUsCard {
  icon: string;
  title: string;
  description: string;
}

interface AboutContent {
  companyName: string;
  description: string;
  mission: string;
  vision: string;
  taxNumber: string;
}

interface ContactInfo {
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  workingHours: string;
  mapUrl: string;
}

interface BankAccount {
  id: string;
  name: string;
  iban: string;
  accountName: string;
  branch: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

interface ShippingInfo {
  freeShippingLimit: string;
  note: string;
}

export default function SayfalarPage() {
  const navigate = useNavigate();
  const { fetchContent, saveContent, loading: contentLoading } = usePageContents();
  const [activeTab, setActiveTab] = useState<'hero' | 'whyus' | 'about' | 'contact' | 'banks' | 'shipping'>('hero');
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isLoading, setIsLoading] = useState(true);

  // Hero Slides
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([
    {
      image: 'https://readdy.ai/api/search-image?query=professional%20construction%20site%20with%20workers%20building%20modern%20structure%20concrete%20steel%20beams%20dramatic%20lighting%20industrial%20atmosphere%20cinematic%20wide%20angle%20shot%20high%20quality%20photography%20warm%20tones&width=1440&height=800&seq=hero1&orientation=landscape',
      badge: 'Türkiye\'nin Güvenilir Yapı Marketi',
      title: 'İnşaat ve Yapı',
      highlight: 'Malzemelerinde',
      subtitle: 'Güvenilir Çözüm Ortağınız',
      desc: 'Profesyonel ustalar ve inşaat firmaları için geniş ürün yelpazesi, uygun fiyatlar ve hızlı teslimat.',
      accent: '#E85D04',
    },
    {
      image: 'https://readdy.ai/api/search-image?query=hardware%20store%20interior%20shelves%20full%20of%20tools%20equipment%20professional%20lighting%20warm%20tones%20organized%20products%20industrial%20setting%20high%20quality%20photography%20wide%20angle%20bright%20modern%20store&width=1440&height=800&seq=hero2&orientation=landscape',
      badge: 'Toptan & Perakende Satış',
      title: 'Hırdavat ve',
      highlight: 'Nalburiye',
      subtitle: 'Ürünlerinde Lider',
      desc: 'Toptan ve perakende satış seçenekleri ile en uygun fiyat garantisi. 3.000 TL üzeri ücretsiz kargo.',
      accent: '#E85D04',
    },
    {
      image: 'https://readdy.ai/api/search-image?query=colorful%20paint%20cans%20buckets%20arranged%20beautifully%20on%20shelf%20bright%20vivid%20colors%20red%20yellow%20green%20blue%20orange%20paint%20store%20interior%20professional%20photography%20warm%20lighting%20vibrant%20display&width=1440&height=800&seq=hero3&orientation=landscape',
      badge: 'Kalite Garantili Ürünler',
      title: 'Boya ve',
      highlight: 'Kaplama',
      subtitle: 'Ürünlerinde Uzman',
      desc: 'Tüm ürünlerimiz kalite kontrolünden geçmiş ve garantilidir. Uzman ekibimizle her zaman yanınızdayız.',
      accent: '#E85D04',
    },
    {
      image: 'https://readdy.ai/api/search-image?query=modern%20professional%20plumbing%20pipes%20fittings%20valves%20bathroom%20fixtures%20showroom%20display%20bright%20clean%20interior%20warm%20lighting%20organized%20professional%20photography%20high%20quality&width=1440&height=800&seq=hero4&orientation=landscape',
      badge: 'Tesisat Çözümleri',
      title: 'Tesisat ve',
      highlight: 'Isıtma',
      subtitle: 'Sistemlerinde Uzman',
      desc: 'PPR boru, vana, batarya ve tüm tesisat malzemeleri tek adreste. Profesyonel montaj desteği.',
      accent: '#E85D04',
    },
    {
      image: 'https://readdy.ai/api/search-image?query=modern%20electrical%20supplies%20store%20interior%20LED%20lights%20circuit%20breakers%20cables%20switches%20organized%20shelves%20bright%20professional%20photography%20warm%20lighting%20high%20quality%20wide%20angle&width=1440&height=800&seq=hero5&orientation=landscape',
      badge: 'Elektrik Malzemeleri',
      title: 'Elektrik ve',
      highlight: 'Aydınlatma',
      subtitle: 'Çözümlerinde Güvenilir',
      desc: 'Kablo, sigorta, priz, anahtar ve LED aydınlatma ürünleri. Güvenli ve kaliteli elektrik malzemeleri.',
      accent: '#E85D04',
    },
  ]);

  // Why Us Cards
  const [whyUsCards, setWhyUsCards] = useState<WhyUsCard[]>([
    {
      icon: 'ri-box-3-line',
      title: 'Geniş Ürün Yelpazesi',
      description: 'İnşaat, hırdavat ve nalburiye sektöründe ihtiyacınız olan her şey tek bir çatı altında'
    },
    {
      icon: 'ri-price-tag-3-line',
      title: 'Uygun Fiyatlar',
      description: 'Toptan ve perakende satış seçenekleri ile en uygun fiyat garantisi'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Güvenilir Alışveriş',
      description: 'Kaliteli ürünler ve güvenli ödeme yöntemleri ile huzurlu alışveriş'
    },
    {
      icon: 'ri-truck-line',
      title: 'Hızlı Kargo',
      description: '3.000 TL ve üzeri siparişlerde ücretsiz kargo, tüm siparişler en kısa sürede kapınızda'
    },
    {
      icon: 'ri-customer-service-2-line',
      title: '7/24 Destek',
      description: 'Müşteri memnuniyeti odaklı profesyonel destek ekibimiz her zaman yanınızda'
    },
    {
      icon: 'ri-medal-line',
      title: 'Kalite Garantisi',
      description: 'Tüm ürünlerimiz kalite kontrolünden geçmiş ve garantilidir'
    }
  ]);

  // About Content
  const [aboutContent, setAboutContent] = useState<AboutContent>({
    companyName: 'KARESAN GAYRİMENKUL TEKNİK İNŞAAT YAPI TAAHHÜTLER SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
    description: 'KARESAN YAPI MARKET, inşaat, hırdavat ve nalburiye sektöründe dayanıklı, kaliteli ürünler ve uygun fiyatlarla hizmet veren güvenilir bir yapı marketidir. Profesyonel ustalar, inşaat firmaları ve bireysel müşteriler için geniş ürün yelpazesi sunmaktadır.',
    mission: 'Müşterilerimize kaliteli, güvenilir ve uygun fiyatlı yapı malzemeleri sunarak inşaat ve tadilat projelerinde en doğru çözüm ortağı olmak.',
    vision: 'Yapı market sektöründe yenilikçi, kaliteli hizmet ve müşteri memnuniyeti ile öne çıkan lider bir marka olmak.',
    taxNumber: 'Eklenecek'
  });

  // Contact Info
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    address: 'HALKALI MERKEZ MAH. 1.ÇEŞME SK. NO: 13 E\nKÜÇÜKÇEKMECE / İSTANBUL',
    phone: '+90 532 500 38 69',
    whatsapp: '+90 532 500 38 69',
    email: 'info@karesanyapimarket.com',
    workingHours: 'Pazartesi - Cumartesi: 08:00 - 19:00\nPazar: 09:00 - 17:00',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.5!2d28.7897!3d41.0082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b55f8b6e8b8b8b%3A0x0!2sHalkal%C4%B1+Merkez+Mah.+1.+%C3%87e%C5%9Fme+Sk.+No%3A13E%2C+K%C3%BC%C3%A7%C3%BCk%C3%A7ekmece%2C+%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str&q=Halkal%C4%B1+Merkez+Mah.+1.+%C3%87e%C5%9Fme+Sk.+No:13E,+K%C3%BC%C3%A7%C3%BCk%C3%A7ekmece,+%C4%B0stanbul'
  });

  // Bank Accounts
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([
    {
      id: 'qnb',
      name: 'QNB Finansbank',
      iban: 'TR46 0011 1000 0000 0065 2141 38',
      accountName: 'KARESAN GAYRIMENKUL TEK. İNŞ. YAPI TAAH. İŞL. SAN. VE TİC. LTD. ŞTİ.',
      branch: '',
      icon: 'ri-bank-line',
      color: '#8B0000',
      bgColor: '#fff5f5',
      borderColor: '#fecaca',
    },
    {
      id: 'garanti',
      name: 'Garanti BBVA',
      iban: 'TR93 0006 2001 0460 0006 2939 67',
      accountName: 'KARESAN GAYRIMENKUL TEK. İNŞ. YAPI TAAH. İŞL. SAN. VE TİC. LTD. ŞTİ.',
      branch: '',
      icon: 'ri-bank-line',
      color: '#00A651',
      bgColor: '#f0fdf4',
      borderColor: '#bbf7d0',
    },
    {
      id: 'yapikredi',
      name: 'YapıKredi Bankası',
      iban: 'TR73 0006 7010 0000 0007 9189 584',
      accountName: 'KARESAN GAYRIMENKUL TEK. İNŞ. YAPI TAAH. İŞL. SAN. VE TİC. LTD. ŞTİ.',
      branch: '',
      icon: 'ri-bank-line',
      color: '#003087',
      bgColor: '#eff6ff',
      borderColor: '#bfdbfe',
    },
  ]);

  // Shipping Info
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    freeShippingLimit: '500',
    note: 'Saat 14:00\'a kadar verilen siparişler aynı gün kargoya verilir.'
  });

  // Load from Supabase
  useEffect(() => {
    const loadAllContents = async () => {
      setIsLoading(true);
      try {
        // Hero Slides
        const heroData = await fetchContent('page_hero_slides');
        if (heroData && Array.isArray(heroData) && heroData.length > 0) {
          setHeroSlides(heroData);
        }

        // Why Us Cards
        const whyUsData = await fetchContent('page_whyus_cards');
        if (whyUsData && Array.isArray(whyUsData) && whyUsData.length > 0) {
          setWhyUsCards(whyUsData);
        }

        // About Content
        const aboutData = await fetchContent('page_about_content');
        if (aboutData) {
          setAboutContent(aboutData);
        }

        // Contact Info
        const contactData = await fetchContent('page_contact_info');
        if (contactData) {
          setContactInfo(contactData);
        }

        // Bank Accounts
        const banksData = await fetchContent('page_bank_accounts');
        if (banksData && Array.isArray(banksData) && banksData.length > 0) {
          setBankAccounts(banksData);
        }

        // Shipping Info
        const shippingData = await fetchContent('page_shipping_info');
        if (shippingData) {
          setShippingInfo(shippingData);
        }
      } catch (error) {
        console.error('İçerik yükleme hatası:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadAllContents();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    setStatus('idle');

    try {
      // Tüm içerikleri Supabase'e kaydet
      await Promise.all([
        saveContent('page_hero_slides', heroSlides),
        saveContent('page_whyus_cards', whyUsCards),
        saveContent('page_about_content', aboutContent),
        saveContent('page_contact_info', contactInfo),
        saveContent('page_bank_accounts', bankAccounts),
        saveContent('page_shipping_info', shippingInfo),
      ]);

      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error('Kaydetme hatası:', error);
      setStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  const updateHeroSlide = (index: number, field: keyof HeroSlide, value: string) => {
    const updated = [...heroSlides];
    updated[index] = { ...updated[index], [field]: value };
    setHeroSlides(updated);
  };

  const addHeroSlide = () => {
    setHeroSlides([
      ...heroSlides,
      {
        image: 'https://readdy.ai/api/search-image?query=construction%20building%20materials%20professional%20photography%20industrial%20background%20warm%20lighting%20high%20quality&width=1440&height=800&seq=hero_new&orientation=landscape',
        badge: 'Yeni Slayt',
        title: 'Başlık',
        highlight: 'Vurgulu Metin',
        subtitle: 'Alt Başlık',
        desc: 'Açıklama metni buraya gelecek.',
        accent: '#E85D04',
      },
    ]);
  };

  const deleteHeroSlide = (index: number) => {
    if (heroSlides.length <= 1) {
      alert('En az bir slayt bulunmalıdır!');
      return;
    }
    const updated = heroSlides.filter((_, i) => i !== index);
    setHeroSlides(updated);
  };

  const updateWhyUsCard = (index: number, field: keyof WhyUsCard, value: string) => {
    const updated = [...whyUsCards];
    updated[index] = { ...updated[index], [field]: value };
    setWhyUsCards(updated);
  };

  const updateBankAccount = (index: number, field: keyof BankAccount, value: string) => {
    const updated = [...bankAccounts];
    updated[index] = { ...updated[index], [field]: value };
    setBankAccounts(updated);
  };

  const addBankAccount = () => {
    const newId = `bank_${Date.now()}`;
    setBankAccounts([
      ...bankAccounts,
      {
        id: newId,
        name: 'Yeni Banka',
        iban: 'TR00 0000 0000 0000 0000 0000 00',
        accountName: 'KARESAN GAYRIMENKUL TEK. İNŞ. YAPI TAAH. İŞL. SAN. VE TİC. LTD. ŞTİ.',
        branch: '',
        icon: 'ri-bank-line',
        color: '#0077B6',
        bgColor: '#eff6ff',
        borderColor: '#bfdbfe',
      },
    ]);
  };

  const deleteBankAccount = (index: number) => {
    if (bankAccounts.length <= 1) {
      alert('En az bir banka hesabı bulunmalıdır!');
      return;
    }
    const updated = bankAccounts.filter((_, i) => i !== index);
    setBankAccounts(updated);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  if (isLoading) {
    return (
      <AdminGuard>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <i className="ri-loader-4-line text-4xl text-blue-600 animate-spin mb-4"></i>
            <p className="text-gray-600">İçerikler yükleniyor...</p>
          </div>
        </div>
      </AdminGuard>
    );
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <Link to="/admin" className="text-gray-600 hover:text-gray-900">
                  <i className="ri-arrow-left-line text-xl"></i>
                </Link>
                <h1 className="text-xl font-bold text-gray-900">Sayfa İçerik Yönetimi</h1>
              </div>
              <button
                onClick={handleSave}
                disabled={isSaving || contentLoading}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                {isSaving ? (
                  <>
                    <i className="ri-loader-4-line animate-spin"></i>
                    Kaydediliyor...
                  </>
                ) : (
                  <>
                    <i className="ri-save-line"></i>
                    Değişiklikleri Kaydet
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Success/Error Messages */}
          {saveStatus === 'success' && (
            <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center gap-2">
              <i className="ri-checkbox-circle-line text-xl"></i>
              <span>Değişiklikler başarıyla Supabase'e kaydedildi!</span>
            </div>
          )}

          {saveStatus === 'error' && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center gap-2">
              <i className="ri-error-warning-line text-xl"></i>
              <span>Kaydedilirken bir hata oluştu. Lütfen tekrar deneyin.</span>
            </div>
          )}

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="flex overflow-x-auto">
              {[
                { id: 'hero', label: 'Ana Sayfa Hero', icon: 'ri-home-line' },
                { id: 'whyus', label: 'Neden Biz?', icon: 'ri-star-line' },
                { id: 'about', label: 'Hakkımızda', icon: 'ri-information-line' },
                { id: 'contact', label: 'İletişim', icon: 'ri-mail-line' },
                { id: 'banks', label: 'Banka Hesapları', icon: 'ri-bank-card-line' },
                { id: 'shipping', label: 'Kargo Bilgileri', icon: 'ri-truck-line' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-6 py-4 font-semibold border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <i className={`${tab.icon} text-lg`}></i>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            {/* Hero Section */}
            {activeTab === 'hero' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Ana Sayfa Hero Slaytları</h2>
                    <p className="text-gray-600">Ana sayfanın üst kısmındaki dönen slaytları düzenleyin.</p>
                  </div>
                  <button
                    onClick={addHeroSlide}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap"
                  >
                    <i className="ri-add-line"></i>
                    Yeni Slayt Ekle
                  </button>
                </div>

                <div className="space-y-6">
                  {heroSlides.map((slide, index) => (
                    <div key={index} className="border-2 border-gray-200 rounded-xl p-6 space-y-4 hover:border-blue-300 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                          <h3 className="font-bold text-gray-900 text-lg">Slayt {index + 1}</h3>
                        </div>
                        {heroSlides.length > 1 && (
                          <button
                            onClick={() => deleteHeroSlide(index)}
                            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap"
                          >
                            <i className="ri-delete-bin-line"></i>
                            Sil
                          </button>
                        )}
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Sol Taraf - Form Alanları */}
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Üst Etiket (Badge)</label>
                            <input
                              type="text"
                              value={slide.badge}
                              onChange={(e) => updateHeroSlide(index, 'badge', e.target.value)}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                              placeholder="Türkiye'nin Güvenilir Yapı Marketi"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Başlık (1. Satır)</label>
                            <input
                              type="text"
                              value={slide.title}
                              onChange={(e) => updateHeroSlide(index, 'title', e.target.value)}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                              placeholder="İnşaat ve Yapı"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Vurgulu Metin (2. Satır - Turuncu)</label>
                            <input
                              type="text"
                              value={slide.highlight}
                              onChange={(e) => updateHeroSlide(index, 'highlight', e.target.value)}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                              placeholder="Malzemelerinde"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Alt Başlık (3. Satır)</label>
                            <input
                              type="text"
                              value={slide.subtitle}
                              onChange={(e) => updateHeroSlide(index, 'subtitle', e.target.value)}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                              placeholder="Güvenilir Çözüm Ortağınız"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Açıklama</label>
                            <textarea
                              value={slide.desc}
                              onChange={(e) => updateHeroSlide(index, 'desc', e.target.value)}
                              rows={3}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none text-sm"
                              placeholder="Profesyonel ustalar ve inşaat firmaları için..."
                            ></textarea>
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Görsel URL</label>
                            <textarea
                              value={slide.image}
                              onChange={(e) => updateHeroSlide(index, 'image', e.target.value)}
                              rows={3}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none text-sm font-mono"
                              placeholder="https://..."
                            ></textarea>
                            <p className="text-xs text-gray-500 mt-1">1440x800 boyutunda görsel önerilir</p>
                          </div>
                        </div>

                        {/* Sağ Taraf - Önizleme */}
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Önizleme</label>
                          <div className="relative rounded-lg overflow-hidden border-2 border-gray-200 h-64">
                            <img
                              src={slide.image}
                              alt={`Slayt ${index + 1}`}
                              className="w-full h-full object-cover object-center"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/1440x800/cccccc/666666?text=Görsel+Yüklenemedi';
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
                            <div className="absolute inset-0 flex flex-col justify-center px-6">
                              <span className="text-[#E85D04] text-xs font-bold mb-1">{slide.badge}</span>
                              <h3 className="text-white text-xl font-black leading-tight">{slide.title}</h3>
                              <h3 className="text-[#E85D04] text-xl font-black leading-tight mb-1">{slide.highlight}</h3>
                              <h4 className="text-white text-sm font-bold mb-2">{slide.subtitle}</h4>
                              <p className="text-white/70 text-xs line-clamp-2">{slide.desc}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                  <div className="flex items-start gap-3">
                    <i className="ri-information-line text-blue-600 text-xl flex-shrink-0 mt-0.5"></i>
                    <div className="text-sm text-blue-900">
                      <p className="font-semibold mb-1">Bilgi</p>
                      <p>Slaytlar ana sayfada otomatik olarak 5 saniyede bir değişir. Ziyaretçiler ok tuşları ile manuel olarak da geçiş yapabilir.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Why Us Section */}
            {activeTab === 'whyus' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Neden Biz? Kartları</h2>
                  <p className="text-gray-600 mb-6">Ana sayfadaki "Neden KARESAN?" bölümündeki kartları düzenleyin.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {whyUsCards.map((card, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6 space-y-4">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                          <i className={`${card.icon} text-xl text-white`}></i>
                        </div>
                        <h3 className="font-bold text-gray-900">Kart {index + 1}</h3>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">İkon (Remix Icon)</label>
                        <input
                          type="text"
                          value={card.icon}
                          onChange={(e) => updateWhyUsCard(index, 'icon', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                          placeholder="ri-box-3-line"
                        />
                        <p className="text-xs text-gray-500 mt-1">Örnek: ri-box-3-line, ri-truck-line</p>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Başlık</label>
                        <input
                          type="text"
                          value={card.title}
                          onChange={(e) => updateWhyUsCard(index, 'title', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                          placeholder="Kart başlığı"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Açıklama</label>
                        <textarea
                          value={card.description}
                          onChange={(e) => updateWhyUsCard(index, 'description', e.target.value)}
                          rows={3}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none text-sm"
                          placeholder="Kart açıklaması"
                        ></textarea>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* About Section */}
            {activeTab === 'about' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Hakkımızda Sayfası</h2>
                  <p className="text-gray-600 mb-6">Hakkımızda sayfasındaki şirket bilgilerini düzenleyin.</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Şirket Ünvanı</label>
                  <input
                    type="text"
                    value={aboutContent.companyName}
                    onChange={(e) => setAboutContent({ ...aboutContent, companyName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Şirket ünvanı"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Şirket Açıklaması</label>
                  <textarea
                    value={aboutContent.description}
                    onChange={(e) => setAboutContent({ ...aboutContent, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                    placeholder="Şirket hakkında genel açıklama"
                  ></textarea>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Misyon</label>
                    <textarea
                      value={aboutContent.mission}
                      onChange={(e) => setAboutContent({ ...aboutContent, mission: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                      placeholder="Şirket misyonu"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Vizyon</label>
                    <textarea
                      value={aboutContent.vision}
                      onChange={(e) => setAboutContent({ ...aboutContent, vision: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                      placeholder="Şirket vizyonu"
                    ></textarea>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Vergi Kimlik No</label>
                  <input
                    type="text"
                    value={aboutContent.taxNumber}
                    onChange={(e) => setAboutContent({ ...aboutContent, taxNumber: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Vergi kimlik numarası"
                  />
                </div>
              </div>
            )}

            {/* Contact Section */}
            {activeTab === 'contact' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">İletişim Bilgileri</h2>
                  <p className="text-gray-600 mb-6">İletişim sayfasındaki bilgileri düzenleyin.</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Adres</label>
                  <textarea
                    value={contactInfo.address}
                    onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                    placeholder="Şirket adresi"
                  ></textarea>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Telefon</label>
                    <input
                      type="text"
                      value={contactInfo.phone}
                      onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="+90 532 500 38 69"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">WhatsApp</label>
                    <input
                      type="text"
                      value={contactInfo.whatsapp}
                      onChange={(e) => setContactInfo({ ...contactInfo, whatsapp: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="+90 532 500 38 69"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">E-posta</label>
                  <input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="info@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Çalışma Saatleri</label>
                  <textarea
                    value={contactInfo.workingHours}
                    onChange={(e) => setContactInfo({ ...contactInfo, workingHours: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                    placeholder="Pazartesi - Cuma: 09:00 - 18:00"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Google Maps Embed URL</label>
                  <textarea
                    value={contactInfo.mapUrl}
                    onChange={(e) => setContactInfo({ ...contactInfo, mapUrl: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none text-sm"
                    placeholder="https://www.google.com/maps/embed?pb=..."
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">Google Maps'ten "Embed a map" linkini buraya yapıştırın</p>
                </div>
              </div>
            )}

            {/* Bank Accounts Section */}
            {activeTab === 'banks' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Banka Hesapları</h2>
                    <p className="text-gray-600">Banka Havalesi sayfasındaki banka hesap bilgilerini düzenleyin.</p>
                  </div>
                  <button
                    onClick={addBankAccount}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap"
                  >
                    <i className="ri-add-line"></i>
                    Yeni Banka Ekle
                  </button>
                </div>

                <div className="space-y-6">
                  {bankAccounts.map((bank, index) => (
                    <div key={bank.id} className="border-2 border-gray-200 rounded-xl p-6 space-y-4 hover:border-blue-300 transition-colors">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-12 h-12 rounded-lg flex items-center justify-center text-white"
                            style={{ backgroundColor: bank.color }}
                          >
                            <i className={`${bank.icon} text-xl`}></i>
                          </div>
                          <h3 className="font-bold text-gray-900 text-lg">{bank.name || `Banka ${index + 1}`}</h3>
                        </div>
                        {bankAccounts.length > 1 && (
                          <button
                            onClick={() => deleteBankAccount(index)}
                            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap"
                          >
                            <i className="ri-delete-bin-line"></i>
                            Sil
                          </button>
                        )}
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Banka Adı</label>
                          <input
                            type="text"
                            value={bank.name}
                            onChange={(e) => updateBankAccount(index, 'name', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                            placeholder="QNB Finansbank"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Şube (Opsiyonel)</label>
                          <input
                            type="text"
                            value={bank.branch}
                            onChange={(e) => updateBankAccount(index, 'branch', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                            placeholder="Merkez Şube"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-sm font-semibold text-gray-700 mb-2">IBAN</label>
                          <input
                            type="text"
                            value={bank.iban}
                            onChange={(e) => updateBankAccount(index, 'iban', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm font-mono"
                            placeholder="TR00 0000 0000 0000 0000 0000 00"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Hesap Adı</label>
                          <input
                            type="text"
                            value={bank.accountName}
                            onChange={(e) => updateBankAccount(index, 'accountName', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                            placeholder="Şirket ünvanı"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Ana Renk (Hex)</label>
                          <div className="flex gap-2">
                            <input
                              type="color"
                              value={bank.color}
                              onChange={(e) => updateBankAccount(index, 'color', e.target.value)}
                              className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                            />
                            <input
                              type="text"
                              value={bank.color}
                              onChange={(e) => updateBankAccount(index, 'color', e.target.value)}
                              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm font-mono"
                              placeholder="#0077B6"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Arka Plan Rengi (Hex)</label>
                          <div className="flex gap-2">
                            <input
                              type="color"
                              value={bank.bgColor}
                              onChange={(e) => updateBankAccount(index, 'bgColor', e.target.value)}
                              className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                            />
                            <input
                              type="text"
                              value={bank.bgColor}
                              onChange={(e) => updateBankAccount(index, 'bgColor', e.target.value)}
                              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm font-mono"
                              placeholder="#eff6ff"
                            />
                          </div>
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Kenarlık Rengi (Hex)</label>
                          <div className="flex gap-2">
                            <input
                              type="color"
                              value={bank.borderColor}
                              onChange={(e) => updateBankAccount(index, 'borderColor', e.target.value)}
                              className="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer"
                            />
                            <input
                              type="text"
                              value={bank.borderColor}
                              onChange={(e) => updateBankAccount(index, 'borderColor', e.target.value)}
                              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm font-mono"
                              placeholder="#bfdbfe"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Önizleme */}
                      <div className="mt-4">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Önizleme</label>
                        <div
                          className="rounded-xl border p-4"
                          style={{ backgroundColor: bank.bgColor, borderColor: bank.borderColor }}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-12 h-12 flex items-center justify-center rounded-xl text-white flex-shrink-0"
                              style={{ backgroundColor: bank.color }}
                            >
                              <i className={`${bank.icon} text-xl`}></i>
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-900">{bank.name}</h4>
                              <p className="text-xs text-gray-600 font-mono">{bank.iban}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                  <div className="flex items-start gap-3">
                    <i className="ri-information-line text-blue-600 text-xl flex-shrink-0 mt-0.5"></i>
                    <div className="text-sm text-blue-900">
                      <p className="font-semibold mb-1">Bilgi</p>
                      <p>Banka hesapları Banka Havalesi sayfasında görüntülenir. Renkleri bankanın kurumsal kimliğine uygun seçmeniz önerilir.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Shipping Section */}
            {activeTab === 'shipping' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Kargo Bilgileri</h2>
                  <p className="text-gray-600 mb-6">Kargo ile ilgili bilgileri düzenleyin.</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Ücretsiz Kargo Limiti (TL)</label>
                  <input
                    type="text"
                    value={shippingInfo.freeShippingLimit}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, freeShippingLimit: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="500"
                  />
                  <p className="text-sm text-gray-500 mt-1">Bu tutarın üzerindeki siparişlerde kargo ücretsiz olacak</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Önemli Not</label>
                  <textarea
                    value={shippingInfo.note}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, note: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                    placeholder="Kargo ile ilgili önemli bilgi"
                  ></textarea>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <i className="ri-information-line text-blue-600 text-xl flex-shrink-0 mt-0.5"></i>
                    <div className="text-sm text-blue-900">
                      <p className="font-semibold mb-1">Bilgi</p>
                      <p>Kargo firmaları ve teslimat süreleri tablosu statik içeriklerdir. Bu ayarlar sadece ücretsiz kargo limiti ve genel notları değiştirir.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminGuard>
  );
}