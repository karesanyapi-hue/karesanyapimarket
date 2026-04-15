import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  // Scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sepet sayısını güncelle - sayfa değişiminde ve sepet güncellendiğinde
  useEffect(() => {
    const updateCartCount = () => {
      try {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const count = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
        setCartCount(count);
      } catch (error) {
        console.error('Sepet sayısı güncellenirken hata:', error);
        setCartCount(0);
      }
    };

    // İlk yükleme
    updateCartCount();

    // cartUpdated event'ini dinle
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, [location]);

  const isHomePage = location.pathname === '/';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled || !isHomePage ? 'bg-white shadow-md' : 'bg-transparent'
    }`}>
      {/* Top Bar */}
      <div className={`${isScrolled || !isHomePage ? 'bg-[#023E8A]' : 'bg-[#023E8A]/90'} text-white py-1.5`}>
        <div className="container mx-auto">
          <div className="flex justify-between items-center text-xs">
            <div className="flex items-center gap-6">
              <a href="tel:+905325003869" className="flex items-center gap-2 hover:text-[#E85D04] transition-colors cursor-pointer">
                <i className="ri-phone-line"></i>
                <span className="hidden md:inline">+90 532 500 38 69</span>
              </a>
              <a href="mailto:info@karesanyapimarket.com" className="flex items-center gap-2 hover:text-[#E85D04] transition-colors cursor-pointer">
                <i className="ri-mail-line"></i>
                <span className="hidden md:inline">info@karesanyapimarket.com</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden md:inline">Hızlı Teslimat | Güvenli Alışveriş</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className={`${isScrolled || !isHomePage ? 'py-2' : 'py-3'} transition-all duration-300`}>
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 cursor-pointer">
              <img 
                src="https://public.readdy.ai/ai/img_res/ab9d18fd-efac-49d0-b390-ba29e8c5201f.png"
                alt="KARESAN YAPI MARKET"
                className="h-10 w-10 object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className={`font-extrabold text-base tracking-wide whitespace-nowrap ${
                  isScrolled || !isHomePage ? 'text-[#023E8A]' : 'text-white'
                }`}>KARESAN</span>
                <span className={`font-semibold text-xs tracking-widest whitespace-nowrap ${
                  isScrolled || !isHomePage ? 'text-[#E85D04]' : 'text-[#E85D04]'
                }`}>YAPI MARKET</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link to="/" className={`text-sm font-medium transition-colors cursor-pointer ${
                isScrolled || !isHomePage ? 'text-gray-700 hover:text-[#E85D04]' : 'text-white hover:text-[#E85D04]'
              }`}>
                Ana Sayfa
              </Link>
              <Link to="/magaza" className={`text-sm font-medium transition-colors cursor-pointer ${
                isScrolled || !isHomePage ? 'text-gray-700 hover:text-[#E85D04]' : 'text-white hover:text-[#E85D04]'
              }`}>
                Mağaza
              </Link>
              <Link to="/kategoriler" className={`text-sm font-medium transition-colors cursor-pointer ${
                isScrolled || !isHomePage ? 'text-gray-700 hover:text-[#E85D04]' : 'text-white hover:text-[#E85D04]'
              }`}>
                Kategoriler
              </Link>
              <Link to="/hakkimizda" className={`text-sm font-medium transition-colors cursor-pointer ${
                isScrolled || !isHomePage ? 'text-gray-700 hover:text-[#E85D04]' : 'text-white hover:text-[#E85D04]'
              }`}>
                Hakkımızda
              </Link>
              <Link to="/iletisim" className={`text-sm font-medium transition-colors cursor-pointer ${
                isScrolled || !isHomePage ? 'text-gray-700 hover:text-[#E85D04]' : 'text-white hover:text-[#E85D04]'
              }`}>
                İletişim
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <Link to="/sepet" className="relative cursor-pointer">
                <div className={`w-8 h-8 flex items-center justify-center ${
                  isScrolled || !isHomePage ? 'text-gray-700 hover:text-[#E85D04]' : 'text-white hover:text-[#E85D04]'
                } transition-colors`}>
                  <i className="ri-shopping-cart-line text-xl"></i>
                </div>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#DC2F02] text-white text-xs w-4 h-4 flex items-center justify-center rounded-full" style={{fontSize: '10px'}}>
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`lg:hidden w-8 h-8 flex items-center justify-center ${
                  isScrolled || !isHomePage ? 'text-gray-700' : 'text-white'
                } cursor-pointer`}
              >
                <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl`}></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700 hover:text-[#E85D04] font-medium cursor-pointer">
              Ana Sayfa
            </Link>
            <Link to="/magaza" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700 hover:text-[#E85D04] font-medium cursor-pointer">
              Mağaza
            </Link>
            <Link to="/kategoriler" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700 hover:text-[#E85D04] font-medium cursor-pointer">
              Kategoriler
            </Link>
            <Link to="/hakkimizda" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700 hover:text-[#E85D04] font-medium cursor-pointer">
              Hakkımızda
            </Link>
            <Link to="/iletisim" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700 hover:text-[#E85D04] font-medium cursor-pointer">
              İletişim
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}