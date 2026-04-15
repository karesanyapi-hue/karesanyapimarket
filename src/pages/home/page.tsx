import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';
import { useProducts } from '../../hooks/useProducts';
import { useCart } from '../../hooks/useCart';
import { useSiteSettings } from '../../hooks/useSiteSettings';

export default function HomePage() {
  const { addToCart } = useCart();
  const { settings } = useSiteSettings();
  const showPrices = settings.showPrices;
  const [addedProducts, setAddedProducts] = useState<Set<number>>(new Set());
  const [heroVisible, setHeroVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  // Supabase'den ürünleri çek
  const { products: allProducts, loading: productsLoading } = useProducts();

  // Sadece 20 elektrikli matkap (ID: 356-375)
  const DRILL_IDS = [356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375];
  const featuredProducts = allProducts.filter(p => DRILL_IDS.includes(p.id));

  // Marka adını ürün adından çıkar (ilk kelime)
  const getBrandName = (name: string) => name.split(' ')[0];

  // Hero Slides
  const heroSlides = [
    {
      image: 'https://readdy.ai/api/search-image?query=professional%20construction%20site%20with%20workers%20building%20modern%20structure%20concrete%20steel%20beams%20dramatic%20lighting%20industrial%20atmosphere%20cinematic%20wide%20angle%20shot%20high%20quality%20photography%20warm%20tones&width=1440&height=800&seq=hero1&orientation=landscape',
      badge: 'Türkiye\'nin Güvenilir Yapı Marketi',
      title: 'İnşaat ve Yapı',
      highlight: 'Malzemelerinde',
      subtitle: 'Güvenilir Çözüm Ortağınız',
      desc: 'Profesyonel ustalar ve inşaat firmaları için geniş ürün yelpazesi, uygun fiyatlar ve hızlı teslimat.',
    },
    {
      image: 'https://readdy.ai/api/search-image?query=hardware%20store%20interior%20shelves%20full%20of%20tools%20equipment%20professional%20lighting%20warm%20tones%20organized%20products%20industrial%20setting%20high%20quality%20photography%20wide%20angle%20bright%20modern%20store&width=1440&height=800&seq=hero2&orientation=landscape',
      badge: 'Toptan & Perakende Satış',
      title: 'Hırdavat ve',
      highlight: 'Nalburiye',
      subtitle: 'Ürünlerinde Lider',
      desc: 'Toptan ve perakende satış seçenekleri ile en uygun fiyat garantisi. 3.000 TL üzeri ücretsiz kargo.',
    },
    {
      image: 'https://readdy.ai/api/search-image?query=colorful%20paint%20cans%20buckets%20arranged%20beautifully%20on%20shelf%20bright%20vivid%20colors%20red%20yellow%20green%20blue%20orange%20paint%20store%20interior%20professional%20photography%20warm%20lighting%20vibrant%20display&width=1440&height=800&seq=hero3&orientation=landscape',
      badge: 'Kalite Garantili Ürünler',
      title: 'Boya ve',
      highlight: 'Kaplama',
      subtitle: 'Ürünlerinde Uzman',
      desc: 'Tüm ürünlerimiz kalite kontrolünden geçmiş ve garantilidir. Uzman ekibimizle her zaman yanınızdayız.',
    },
    {
      image: 'https://readdy.ai/api/search-image?query=modern%20professional%20plumbing%20pipes%20fittings%20valves%20bathroom%20fixtures%20showroom%20display%20bright%20clean%20interior%20warm%20lighting%20organized%20professional%20photography%20high%20quality&width=1440&height=800&seq=hero4&orientation=landscape',
      badge: 'Tesisat Çözümleri',
      title: 'Tesisat ve',
      highlight: 'Isıtma',
      subtitle: 'Sistemlerinde Uzman',
      desc: 'PPR boru, vana, batarya ve tüm tesisat malzemeleri tek adreste. Profesyonel montaj desteği.',
    },
    {
      image: 'https://readdy.ai/api/search-image?query=modern%20electrical%20supplies%20store%20interior%20LED%20lights%20circuit%20breakers%20cables%20switches%20organized%20shelves%20bright%20professional%20photography%20warm%20lighting%20high%20quality%20wide%20angle&width=1440&height=800&seq=hero5&orientation=landscape',
      badge: 'Elektrik Malzemeleri',
      title: 'Elektrik ve',
      highlight: 'Aydınlatma',
      subtitle: 'Çözümlerinde Güvenilir',
      desc: 'Kablo, sigorta, priz, anahtar ve LED aydınlatma ürünleri. Güvenli ve kaliteli elektrik malzemeleri.',
    },
  ];

  // Hero otomatik geçiş
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Hero görünürlük animasyonu
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setHeroVisible(true); },
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  // Sepete ekleme
  const handleAddToCart = (product: typeof allProducts[0]) => {
    addToCart({ ...product, quantity: 1 });
    setAddedProducts((prev) => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedProducts((prev) => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 2000);
  };

  // Kampanya slider verileri
  const campaignSlides = [
    {
      badge: 'ÖZEL KAMPANYA',
      discount: '%20',
      title: 'Marshall Boya',
      subtitle: 'İç Cephe Boyalarında',
      desc: 'Marshall iç cephe boyalarında seçili ürünlerde büyük indirim! Sınırlı stok.',
      cta: 'Ürünü İncele',
      link: '/urun/43',
      categoryLink: '/kategoriler/boya',
      bg: 'from-orange-100 to-amber-100',
      accent: '#E85D04',
      badge2: 'Marshall',
      image: 'https://readdy.ai/api/search-image?query=Marshall%20interior%20wall%20paint%2015%20liter%20white%20bucket%20vivid%20bright%20colors%20professional%20studio%20photography%20isolated%20on%20clean%20light%20warm%20background%20sharp%20details%20high%20resolution%20commercial%20product%20display&width=420&height=380&seq=camp1&orientation=portrait',
      tag: 'Boya',
    },
    {
      badge: 'SEZON İNDİRİMİ',
      discount: '%15',
      title: 'Bosch Matkap Ucu',
      subtitle: 'El Aletlerinde',
      desc: 'Bosch profesyonel matkap ucu seti 19 parça — sezon sonu büyük indirim fırsatı.',
      cta: 'Ürünü İncele',
      link: '/urun/100',
      categoryLink: '/kategoriler/hirdavat',
      bg: 'from-slate-100 to-gray-100',
      accent: '#023E8A',
      badge2: 'Bosch',
      image: 'https://readdy.ai/api/search-image?query=Bosch%20professional%20power%20drill%20cordless%20tool%20set%20vivid%20bright%20colors%20professional%20studio%20photography%20isolated%20on%20clean%20light%20background%20sharp%20details%20high%20resolution%20commercial%20product%20display&width=420&height=380&seq=camp2&orientation=portrait',
      tag: 'El Aletleri',
    },
    {
      badge: 'TOPTAN FİYAT',
      discount: '%25',
      title: 'DYO Dış Cephe',
      subtitle: 'Silikonlu Boyalarda',
      desc: 'DYO dış cephe silikonlu boya serisinde toptan alımlara özel fiyat avantajı.',
      cta: 'Ürünü İncele',
      link: '/urun/44',
      categoryLink: '/kategoriler/boya',
      bg: 'from-green-100 to-emerald-100',
      accent: '#059669',
      badge2: 'DYO',
      image: 'https://readdy.ai/api/search-image?query=DYO%20exterior%20silicone%20wall%20paint%2015%20liter%20bucket%20vivid%20bright%20colors%20professional%20studio%20photography%20isolated%20on%20clean%20light%20green%20background%20sharp%20details%20high%20resolution%20commercial%20product%20display&width=420&height=380&seq=camp3&orientation=portrait',
      tag: 'Boya',
    },
    {
      badge: 'YENİ SEZON',
      discount: '%10',
      title: 'PPR Boru 20mm',
      subtitle: 'Tesisat Ürünlerinde',
      desc: 'PPR boru ve tesisat ürünlerinde yeni sezon kampanyası başladı. Hızlı teslimat.',
      cta: 'Ürünü İncele',
      link: '/urun/25',
      categoryLink: '/kategoriler/tesisat',
      bg: 'from-cyan-100 to-sky-100',
      accent: '#0284C7',
      badge2: 'Tesisat',
      image: 'https://readdy.ai/api/search-image?query=Vaillant%20boiler%20heating%20system%20plumbing%20product%20vivid%20bright%20colors%20professional%20studio%20photography%20isolated%20on%20clean%20light%20background%20sharp%20details%20high%20resolution%20commercial%20product%20display&width=420&height=380&seq=camp4&orientation=portrait',
      tag: 'Tesisat',
    },
    {
      badge: 'FLAŞ İNDİRİM',
      discount: '%30',
      title: 'LED Ampul 10W',
      subtitle: 'Elektrik Ürünlerinde',
      desc: 'Enerji tasarruflu LED ampul 10 lu paket — flaş indirim fırsatını kaçırma!',
      cta: 'Ürünü İncele',
      link: '/urun/35',
      categoryLink: '/kategoriler/elektrik',
      bg: 'from-yellow-100 to-orange-100',
      accent: '#D97706',
      badge2: 'LED',
      image: 'https://readdy.ai/api/search-image?query=Schneider%20Electric%20circuit%20breaker%20distribution%20board%20panel%20vivid%20bright%20colors%20professional%20studio%20photography%20isolated%20on%20clean%20light%20yellow%20background%20sharp%20details%20high%20resolution%20commercial%20product%20display&width=420&height=380&seq=camp5&orientation=portrait',
      tag: 'Elektrik',
    },
    {
      badge: 'SÜPER FIRSAT',
      discount: '%35',
      title: 'Portland Çimento',
      subtitle: 'İnşaat Malzemelerinde',
      desc: 'Toplu çimento alımlarında %35\'e varan indirim! Büyük projeler için ideal fiyatlar.',
      cta: 'Ürünü İncele',
      link: '/urun/1',
      categoryLink: '/kategoriler/insaat-malzemeleri',
      bg: 'from-rose-100 to-pink-100',
      accent: '#E11D48',
      badge2: 'Portland',
      image: 'https://readdy.ai/api/search-image?query=Portland%20cement%20bag%2050kg%20construction%20material%20vivid%20bright%20colors%20professional%20studio%20photography%20isolated%20on%20clean%20light%20pink%20background%20sharp%20details%20high%20resolution%20commercial%20product%20display&width=420&height=380&seq=camp6&orientation=portrait',
      tag: 'İnşaat',
    },
    {
      badge: 'HAFTA SONU',
      discount: '%18',
      title: 'Antipas Boya 3.5L',
      subtitle: 'Boya Ürünlerinde',
      desc: 'Metal yüzeyler için antipas boya — hafta sonu özel fiyatları ile kaçırma!',
      cta: 'Ürünü İncele',
      link: '/urun/47',
      categoryLink: '/kategoriler/boya',
      bg: 'from-teal-100 to-cyan-100',
      accent: '#0D9488',
      badge2: 'Antipas',
      image: 'https://readdy.ai/api/search-image?query=PPR%20pipe%20plumbing%20fittings%20valves%20set%20vivid%20bright%20colors%20professional%20studio%20photography%20isolated%20on%20clean%20light%20teal%20background%20sharp%20details%20high%20resolution%20commercial%20product%20display&width=420&height=380&seq=camp7&orientation=portrait',
      tag: 'Boya',
    },
    {
      badge: 'BÜYÜK İNDİRİM',
      discount: '%22',
      title: 'Sprey Boya Seti',
      subtitle: '6 Renk Seçeneği',
      desc: 'Renkli sprey boya seti 6 parça — dekorasyon ve tamir işleri için büyük indirim.',
      cta: 'Ürünü İncele',
      link: '/urun/45',
      categoryLink: '/kategoriler/boya',
      bg: 'from-violet-100 to-gray-100',
      accent: '#7C3AED',
      badge2: 'Sprey',
      image: 'https://readdy.ai/api/search-image?query=LED%20bulb%20energy%20saving%20light%20set%20colorful%20vivid%20bright%20professional%20studio%20photography%20isolated%20on%20clean%20light%20background%20sharp%20details%20high%20resolution%20commercial%20product%20display&width=420&height=380&seq=camp8&orientation=portrait',
      tag: 'Boya',
    },
    {
      badge: 'PROFESYONEL',
      discount: '%28',
      title: 'Stanley Tornavida',
      subtitle: 'El Aletleri Setinde',
      desc: 'Stanley 10 parça tornavida seti — profesyonel usta kalitesi, uygun fiyat.',
      cta: 'Ürünü İncele',
      link: '/urun/101',
      categoryLink: '/kategoriler/hirdavat',
      bg: 'from-amber-100 to-yellow-100',
      accent: '#B45309',
      badge2: 'Stanley',
      image: 'https://readdy.ai/api/search-image?query=professional%20hand%20tools%20set%20screwdriver%20wrench%20pliers%20vivid%20bright%20colors%20professional%20studio%20photography%20isolated%20on%20clean%20light%20amber%20background%20sharp%20details%20high%20resolution%20commercial%20product%20display&width=420&height=380&seq=camp9&orientation=portrait',
      tag: 'Hırdavat',
    },
    {
      badge: 'TOPLU ALIM',
      discount: '%12',
      title: 'Gazbeton Blok',
      subtitle: 'İnşaat Malzemelerinde',
      desc: 'Hafif ve ısı yalıtımlı gazbeton bloklarda toplu alım kampanyası. Hızlı teslimat.',
      cta: 'Ürünü İncele',
      link: '/urun/6',
      categoryLink: '/kategoriler/insaat-malzemeleri',
      bg: 'from-lime-100 to-green-100',
      accent: '#16A34A',
      badge2: 'Gazbeton',
      image: 'https://readdy.ai/api/search-image?query=aerated%20concrete%20block%20lightweight%20building%20material%20vivid%20bright%20colors%20professional%20studio%20photography%20isolated%20on%20clean%20light%20green%20background%20sharp%20details%20high%20resolution%20commercial%20product%20display&width=420&height=380&seq=camp10&orientation=portrait',
      tag: 'İnşaat',
    },
  ];

  const [campaignSlide, setCampaignSlide] = useState(0);
  const [campaignAnim, setCampaignAnim] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCampaignAnim(false);
      setTimeout(() => {
        setCampaignSlide((prev) => (prev + 1) % campaignSlides.length);
        setCampaignAnim(true);
      }, 300);
    }, 4500);
    return () => clearInterval(interval);
  }, [campaignSlides.length]);

  const handleCampaignNav = (dir: 'prev' | 'next') => {
    setCampaignAnim(false);
    setTimeout(() => {
      setCampaignSlide((prev) =>
        dir === 'next'
          ? (prev + 1) % campaignSlides.length
          : (prev - 1 + campaignSlides.length) % campaignSlides.length
      );
      setCampaignAnim(true);
    }, 250);
  };

  const campaignSlideAnim = {
    opacity: campaignAnim ? 1 : 0,
    transform: campaignAnim ? 'translateY(0)' : 'translateY(3px)',
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section ref={heroRef} className="relative w-full h-screen min-h-[680px] max-h-[900px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover object-center" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent z-10"></div>
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-3xl">
              <div
                className={`flex items-center gap-2 mb-5 transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: '100ms' }}
              >
                <span className="text-[#E85D04] text-xs font-bold tracking-widest uppercase">{heroSlides[currentSlide].badge}</span>
              </div>
              <h1
                className={`text-4xl lg:text-6xl font-black text-white leading-tight mb-2 transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: '200ms', fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {heroSlides[currentSlide].title}
              </h1>
              <h1
                className={`text-4xl lg:text-6xl font-black text-[#E85D04] leading-tight mb-2 transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: '300ms', fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {heroSlides[currentSlide].highlight}
              </h1>
              <h2
                className={`text-2xl lg:text-3xl font-bold text-white/90 mb-6 transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: '400ms', fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {heroSlides[currentSlide].subtitle}
              </h2>
              <p
                className={`text-base text-white/75 mb-10 max-w-xl leading-relaxed transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: '500ms' }}
              >
                {heroSlides[currentSlide].desc}
              </p>
              <div
                className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: '600ms' }}
              >
                <Link to="/magaza">
                  <button className="group flex items-center gap-3 bg-[#E85D04] hover:bg-[#DC2F02] text-white px-7 py-3.5 text-sm font-bold rounded-lg shadow-2xl shadow-[#E85D04]/30 transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer">
                    <i className="ri-store-2-line text-lg"></i>
                    Ürünleri İncele
                    <i className="ri-arrow-right-line text-lg group-hover:translate-x-1 transition-transform"></i>
                  </button>
                </Link>
                <Link to="/iletisim">
                  <button className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-7 py-3.5 text-sm font-bold rounded-lg transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer">
                    <i className="ri-phone-line text-lg"></i>
                    Bize Ulaşın
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${index === currentSlide ? 'w-8 h-2 bg-[#E85D04]' : 'w-2 h-2 bg-white/40 hover:bg-white/70'}`}
            />
          ))}
        </div>
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 rounded-full text-white transition-all cursor-pointer"
        >
          <i className="ri-arrow-left-s-line text-xl"></i>
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 rounded-full text-white transition-all cursor-pointer"
        >
          <i className="ri-arrow-right-s-line text-xl"></i>
        </button>
        <div className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs tracking-widest" style={{ writingMode: 'vertical-rl' }}>SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent animate-pulse"></div>
        </div>
        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col gap-6">
          {[
            { value: '350+', label: 'Ürün' },
            { value: '15+', label: 'Yıl' },
            { value: '24/7', label: 'Destek' },
          ].map((stat, i) => (
            <div key={i} className="text-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-5 py-4">
              <div className="text-2xl font-black text-[#E85D04]">{stat.value}</div>
              <div className="text-xs text-white/70 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#023E8A] text-white py-5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-white/20">
            {[
              { icon: 'ri-box-3-line', value: '350+', label: 'Ürün Çeşidi' },
              { icon: 'ri-truck-line', value: '5.000 TL+', label: 'Ücretsiz Kargo' },
              { icon: 'ri-customer-service-2-line', value: '7/24', label: 'Müşteri Desteği' },
              { icon: 'ri-medal-line', value: '15+', label: 'Yıllık Deneyim' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3 px-4 first:pl-0">
                <div className="w-10 h-10 flex items-center justify-center bg-[#E85D04]/20 rounded-lg shrink-0">
                  <i className={`${stat.icon} text-[#E85D04] text-xl`}></i>
                </div>
                <div>
                  <div className="text-lg font-black leading-tight">{stat.value}</div>
                  <div className="text-xs text-white/60">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#E85D04] text-sm font-bold tracking-widest uppercase">Kategoriler</span>
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mt-2 mb-3">İhtiyacınız Olan Her Şey</h2>
            <p className="text-gray-500 text-base">Geniş ürün yelpazemizden ihtiyacınıza uygun kategoriyi seçin</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5">
            {[
              { name: 'İnşaat Malzemeleri', slug: 'insaat-malzemeleri', icon: 'ri-building-line', color: 'from-orange-500 to-orange-600', image: 'https://readdy.ai/api/search-image?query=construction%20materials%20cement%20bricks%20sand%20gravel%20building%20supplies%20professional%20photography%20simple%20clean%20background&width=400&height=200&seq=cat1&orientation=landscape' },
              { name: 'Hırdavat', slug: 'hirdavat', icon: 'ri-tools-line', color: 'from-red-500 to-red-600', image: 'https://readdy.ai/api/search-image?query=hardware%20tools%20screws%20bolts%20nuts%20wrenches%20professional%20photography%20simple%20clean%20background&width=400&height=200&seq=cat2&orientation=landscape' },
              { name: 'Nalburiye', slug: 'nalburiye', icon: 'ri-hammer-line', color: 'from-yellow-500 to-yellow-600', image: 'https://readdy.ai/api/search-image?query=ironmongery%20door%20handles%20locks%20hinges%20metal%20hardware%20professional%20photography%20simple%20clean%20background&width=400&height=200&seq=cat3&orientation=landscape' },
              { name: 'Boya', slug: 'boya', icon: 'ri-paint-brush-line', color: 'from-green-500 to-green-600', image: 'https://readdy.ai/api/search-image?query=colorful%20paint%20cans%20buckets%20vivid%20red%20yellow%20green%20blue%20orange%20arranged%20on%20shelf%20bright%20vibrant%20professional%20photography%20simple%20clean%20background&width=400&height=200&seq=cat4v2&orientation=landscape' },
              { name: 'Tesisat', slug: 'tesisat', icon: 'ri-water-flash-line', color: 'from-cyan-500 to-cyan-600', image: 'https://readdy.ai/api/search-image?query=plumbing%20pipes%20fittings%20valves%20water%20supply%20professional%20photography%20simple%20clean%20background&width=400&height=200&seq=cat5&orientation=landscape' },
              { name: 'Elektrik', slug: 'elektrik', icon: 'ri-flashlight-line', color: 'from-amber-500 to-amber-600', image: 'https://readdy.ai/api/search-image?query=electrical%20cables%20switches%20sockets%20circuit%20breakers%20professional%20photography%20simple%20clean%20background&width=400&height=200&seq=cat6&orientation=landscape' },
            ].map((category) => (
              <Link
                key={category.slug}
                to={`/kategoriler/${category.slug}`}
                className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="h-36 overflow-hidden">
                  <img src={category.image} alt={category.name} className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center gap-3">
                  <div className={`w-9 h-9 flex items-center justify-center bg-gradient-to-br ${category.color} rounded-lg shrink-0`}>
                    <i className={`${category.icon} text-white text-lg`}></i>
                  </div>
                  <span className="text-white font-bold text-sm group-hover:text-[#E85D04] transition-colors">{category.name}</span>
                  <i className="ri-arrow-right-line text-white/60 ml-auto group-hover:translate-x-1 transition-transform"></i>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/kategoriler">
              <button className="inline-flex items-center gap-2 border-2 border-[#023E8A] text-[#023E8A] hover:bg-[#023E8A] hover:text-white px-6 py-3 rounded-lg font-bold transition-all duration-300 cursor-pointer whitespace-nowrap">
                Tüm Kategoriler
                <i className="ri-arrow-right-line"></i>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Kampanya / İndirim Slider Banner */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-7">
            <div>
              <span className="text-[#E85D04] text-sm font-bold tracking-widest uppercase">Kampanyalar</span>
              <h2 className="text-2xl lg:text-3xl font-black text-gray-900 mt-1">Özel İndirim &amp; Fırsatlar</h2>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => handleCampaignNav('prev')} className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-gray-200 hover:border-[#E85D04] hover:text-[#E85D04] text-gray-500 transition-all cursor-pointer">
                <i className="ri-arrow-left-s-line text-lg"></i>
              </button>
              <button onClick={() => handleCampaignNav('next')} className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-gray-200 hover:border-[#E85D04] hover:text-[#E85D04] text-gray-500 transition-all cursor-pointer">
                <i className="ri-arrow-right-s-line text-lg"></i>
              </button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl">
            <div style={campaignSlideAnim} className="transition-all duration-300">
              {(() => {
                const slide = campaignSlides[campaignSlide];
                return (
                  <div className={`bg-gradient-to-br ${slide.bg} rounded-2xl overflow-hidden border border-gray-100`}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[280px]">
                      <div className="flex flex-col justify-center px-8 py-10 lg:py-12">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-xs font-black px-3 py-1 rounded-full text-white tracking-widest uppercase" style={{ backgroundColor: slide.accent }}>{slide.badge}</span>
                          <span className="text-xs font-bold px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-600">{slide.badge2}</span>
                          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-white/70 text-gray-500">{slide.tag}</span>
                        </div>
                        <div className="flex items-end gap-4 mb-3">
                          <div className="text-6xl lg:text-7xl font-black leading-none" style={{ color: slide.accent }}>{slide.discount}</div>
                          <div className="pb-1">
                            <div className="text-xl lg:text-2xl font-black text-gray-900 leading-tight">{slide.title}</div>
                            <div className="text-base font-semibold text-gray-600">{slide.subtitle}</div>
                          </div>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-sm">{slide.desc}</p>
                        <Link to={slide.link}>
                          <button className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-all hover:scale-105 cursor-pointer whitespace-nowrap w-fit" style={{ backgroundColor: slide.accent }}>
                            {slide.cta}
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </Link>
                        <Link to={slide.categoryLink} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-gray-800 transition-colors cursor-pointer">
                          <i className="ri-grid-line text-sm"></i>
                          Tüm {slide.tag} ürünlerini gör
                        </Link>
                      </div>
                      <div className="relative flex items-center justify-center overflow-hidden min-h-[220px] lg:min-h-0">
                        <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-72 h-72 rounded-full opacity-10" style={{ backgroundColor: slide.accent }}></div>
                        <div className="absolute right-8 top-1/2 -translate-y-1/2 w-44 h-44 rounded-full opacity-5" style={{ backgroundColor: slide.accent }}></div>
                        <div className="relative z-10 w-64 h-64 lg:w-72 lg:h-72">
                          <img src={slide.image} alt={slide.title} className="w-full h-full object-contain drop-shadow-xl" />
                        </div>
                        <div className="absolute top-6 right-6 w-16 h-16 rounded-full flex flex-col items-center justify-center text-white font-black shadow-lg z-20" style={{ backgroundColor: slide.accent }}>
                          <span className="text-xs leading-none">İND.</span>
                          <span className="text-lg leading-none">{slide.discount}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mt-5">
            {campaignSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => { setCampaignAnim(false); setTimeout(() => { setCampaignSlide(i); setCampaignAnim(true); }, 250); }}
                className={`transition-all duration-300 rounded-full cursor-pointer ${i === campaignSlide ? 'w-6 h-2 bg-[#E85D04]' : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products — Öne Çıkan Ürünler */}
      <section className="py-16 bg-[#f8f7f5]">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-[#E85D04] text-sm font-bold tracking-widest uppercase">Öne Çıkan</span>
              <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mt-2 mb-2">Öne Çıkan Ürünler</h2>
              <p className="text-gray-500">Elektrikli matkaplar — en çok tercih edilen markalar</p>
            </div>
            <Link to="/magaza" className="hidden md:flex items-center gap-2 text-[#023E8A] font-bold hover:text-[#E85D04] transition-colors cursor-pointer whitespace-nowrap">
              Tümünü Gör <i className="ri-arrow-right-line"></i>
            </Link>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 overflow-hidden animate-pulse">
                  <div className="h-52 bg-gray-100"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                    <div className="h-8 bg-gray-100 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" data-product-shop>
              {featuredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-xl hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-100">
                  <div className="relative h-52 overflow-hidden bg-gray-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-400"
                    />
                    {/* Marka badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-black px-2.5 py-1 rounded-md shadow-sm border border-gray-100">
                      {getBrandName(product.name)}
                    </div>
                    {product.stock < 10 && product.stock > 0 && (
                      <div className="absolute bottom-3 left-3 bg-[#E85D04] text-white text-xs font-bold px-2 py-1 rounded-md">
                        Son {product.stock} adet
                      </div>
                    )}
                    {product.stock === 0 && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="text-white font-bold">Stokta Yok</span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link to={`/urun/${product.id}`}>
                        <button className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-md text-gray-700 hover:text-[#E85D04] transition-colors cursor-pointer">
                          <i className="ri-eye-line text-sm"></i>
                        </button>
                      </Link>
                    </div>
                  </div>
                  <div className="p-4">
                    <Link to={`/urun/${product.id}`} className="block">
                      <h3 className="font-bold text-gray-900 mb-1 hover:text-[#E85D04] transition-colors line-clamp-2 text-sm leading-snug">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-gray-400 mb-3 line-clamp-1">{product.category}</p>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        {showPrices ? (
                          <>
                            <div className="text-xs text-gray-400 line-through">₺{product.retailPrice.toFixed(2)}</div>
                            <div className="text-lg font-black text-[#023E8A]">₺{product.wholesalePrice.toFixed(2)}</div>
                          </>
                        ) : (
                          <div className="text-sm text-gray-400 italic">Fiyat için iletişime geçin</div>
                        )}
                      </div>
                      <span className="text-xs bg-green-50 text-green-700 font-semibold px-2 py-1 rounded-md">{product.unit}</span>
                    </div>
                    <Button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className={`w-full py-2.5 rounded-lg font-bold text-sm transition-all whitespace-nowrap ${
                        addedProducts.has(product.id)
                          ? 'bg-green-500 text-white'
                          : product.stock === 0
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-[#E85D04] hover:bg-[#DC2F02] text-white shadow-md shadow-[#E85D04]/20'
                      }`}
                    >
                      {addedProducts.has(product.id) ? (
                        <><i className="ri-check-line mr-1"></i>Eklendi!</>
                      ) : product.stock === 0 ? (
                        'Stokta Yok'
                      ) : (
                        <><i className="ri-shopping-cart-line mr-1"></i>Sepete Ekle</>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-10 md:hidden">
            <Link to="/magaza">
              <button className="inline-flex items-center gap-2 bg-[#023E8A] text-white px-8 py-3 rounded-lg font-bold shadow-lg transition-all cursor-pointer whitespace-nowrap">
                Tüm Ürünleri Görüntüle <i className="ri-arrow-right-line"></i>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#E85D04] text-sm font-bold tracking-widest uppercase">Avantajlarımız</span>
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mt-2 mb-3">Neden KARESAN?</h2>
            <p className="text-gray-500">Müşterilerimizin bizi tercih etme nedenleri</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: 'ri-box-3-line', title: 'Geniş Ürün Yelpazesi', description: 'İnşaat, hırdavat ve nalburiye sektöründe ihtiyacınız olan her şey tek bir çatı altında', color: 'text-orange-500 bg-orange-50' },
              { icon: 'ri-price-tag-3-line', title: 'Uygun Fiyatlar', description: 'Toptan ve perakende satış seçenekleri ile en uygun fiyat garantisi', color: 'text-red-500 bg-red-50' },
              { icon: 'ri-shield-check-line', title: 'Güvenilir Alışveriş', description: 'Kaliteli ürünler ve güvenli ödeme yöntemleri ile huzurlu alışveriş', color: 'text-green-500 bg-green-50' },
              { icon: 'ri-truck-line', title: 'Hızlı Kargo', description: '3.000 TL ve üzeri siparişlerde ücretsiz kargo, tüm siparişler en kısa sürede kapınızda', color: 'text-cyan-500 bg-cyan-50' },
              { icon: 'ri-customer-service-2-line', title: '7/24 Destek', description: 'Müşteri memnuniyeti odaklı profesyonel destek ekibimiz her zaman yanınızda', color: 'text-amber-500 bg-amber-50' },
              { icon: 'ri-medal-line', title: 'Kalite Garantisi', description: 'Tüm ürünlerimiz kalite kontrolünden geçmiş ve garantilidir', color: 'text-[#023E8A] bg-orange-50' },
            ].map((feature, index) => (
              <div key={index} className="group flex gap-5 p-6 rounded-xl border border-gray-100 hover:border-[#E85D04]/30 hover:shadow-lg transition-all duration-300">
                <div className={`w-12 h-12 flex items-center justify-center bg-gradient-to-br ${feature.color} rounded-lg shrink-0`}>
                  <i className={`${feature.icon} text-2xl`}></i>
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-20 overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=construction%20workers%20team%20professional%20building%20site%20industrial%20background%20warm%20dramatic%20lighting%20wide%20angle%20cinematic%20photography&width=1440&height=500&seq=cta1&orientation=landscape"
          alt="CTA Background"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#023E8A]/90 via-[#023E8A]/70 to-transparent"></div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-5xl font-black text-white mb-4 leading-tight">
              Projeniz İçin<br />
              <span className="text-[#E85D04]">En İyi Fiyatı</span> Alın
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Toplu alımlarda özel indirimler ve fiyat teklifleri için hemen iletişime geçin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/iletisim">
                <button className="flex items-center gap-2 bg-[#E85D04] hover:bg-[#DC2F02] text-white px-8 py-3 rounded-lg font-bold shadow-xl transition-all hover:scale-105 cursor-pointer whitespace-nowrap">
                  <i className="ri-phone-line text-xl"></i>
                  Teklif Al
                </button>
              </Link>
              <Link to="/magaza">
                <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-3 rounded-lg font-bold transition-all hover:scale-105 cursor-pointer whitespace-nowrap">
                  <i className="ri-store-2-line text-xl"></i>
                  Ürünleri Keşfet
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
