import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#023E8A] text-white">
      <div className="container mx-auto py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Company Info */}
          <div>
            <Link to="/" className="inline-block mb-4 cursor-pointer">
              <img 
                src="https://public.readdy.ai/ai/img_res/ab9d18fd-efac-49d0-b390-ba29e8c5201f.png"
                alt="KARESAN YAPI MARKET" 
                className="h-20 w-20 object-contain"
              />
            </Link>
            <p className="text-sm text-gray-300 mb-4">
              İnşaat, hırdavat ve nalburiye sektöründe kaliteli ürünler ve güvenilir hizmet.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-[#E85D04] rounded-lg transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-lg"></i>
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-[#E85D04] rounded-lg transition-colors cursor-pointer">
                <i className="ri-instagram-line text-lg"></i>
              </a>
              <a href="https://wa.me/905325003869" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-[#25D366] rounded-lg transition-colors cursor-pointer">
                <i className="ri-whatsapp-line text-lg"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link to="/magaza" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  Mağaza
                </Link>
              </li>
              <li>
                <Link to="/kategoriler" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  Kategoriler
                </Link>
              </li>
              <li>
                <Link to="/hakkimizda" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link to="/iletisim" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Müşteri Hizmetleri</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/kargo-bilgileri" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  Kargo Bilgileri
                </Link>
              </li>
              <li>
                <Link to="/iade-politikasi" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  İade Politikası
                </Link>
              </li>
              <li>
                <Link to="/gizlilik-politikasi" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  Gizlilik Politikası
                </Link>
              </li>
              <li>
                <Link to="/banka-havalesi" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  Banka Havalesi
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">İletişim</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <i className="ri-map-pin-line text-[#E85D04] text-xl mt-1"></i>
                <span className="text-sm text-gray-300">
                  HALKALI MERKEZ MAH. 1.ÇEŞME SK. NO: 13 E, KÜÇÜKÇEKMECE / İSTANBUL
                </span>
              </li>
              <li className="flex items-center gap-3">
                <i className="ri-phone-line text-[#E85D04] text-xl"></i>
                <a href="tel:+905325003869" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  +90 532 500 38 69
                </a>
              </li>
              <li className="flex items-center gap-3">
                <i className="ri-mail-line text-[#E85D04] text-xl"></i>
                <a href="mailto:info@karesanyapimarket.com" className="text-sm text-gray-300 hover:text-[#E85D04] transition-colors cursor-pointer">
                  info@karesanyapimarket.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto py-3">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-300">
            <p>&copy; 2026 KARESAN YAPI MARKET. Tüm hakları saklıdır.</p>
            <div className="flex gap-6">
              <Link to="/gizlilik-politikasi" className="hover:text-[#E85D04] transition-colors cursor-pointer">
                Gizlilik Politikası
              </Link>
              <Link to="/iade-politikasi" className="hover:text-[#E85D04] transition-colors cursor-pointer">
                İade Politikası
              </Link>
              <Link to="/admin/login" className="text-xs opacity-40 hover:opacity-100 transition-opacity cursor-pointer flex items-center gap-1">
                <i className="ri-lock-line text-xs"></i>
                Admin
              </Link>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="flex items-center justify-center gap-3 mt-4 pt-4 border-t border-white/10 flex-wrap">
            <span className="text-xs text-gray-400 mr-1">Ödeme Yöntemleri:</span>
            {/* Visa */}
            <Link to="/odeme" className="bg-white rounded-md px-2 py-1 flex items-center justify-center h-8 w-14 cursor-pointer hover:opacity-80 transition-opacity">
              <span className="font-extrabold text-[#1A1F71] text-sm tracking-tight italic">VISA</span>
            </Link>
            {/* Mastercard */}
            <Link to="/odeme" className="bg-white rounded-md px-2 py-1 flex items-center justify-center h-8 w-14 cursor-pointer hover:opacity-80 transition-opacity gap-0.5">
              <span className="w-5 h-5 rounded-full bg-[#EB001B] inline-block -mr-2 opacity-90"></span>
              <span className="w-5 h-5 rounded-full bg-[#F79E1B] inline-block opacity-90"></span>
            </Link>
            {/* Troy */}
            <Link to="/odeme" className="bg-[#003087] rounded-md px-2 py-1 flex items-center justify-center h-8 w-14 cursor-pointer hover:opacity-80 transition-opacity">
              <span className="font-extrabold text-white text-xs tracking-widest">TROY</span>
            </Link>
            {/* Banka Havalesi */}
            <Link to="/banka-havalesi" className="bg-white/10 hover:bg-white/20 rounded-md px-3 py-1 flex items-center justify-center h-8 gap-1 cursor-pointer transition-colors">
              <i className="ri-bank-line text-[#E85D04] text-sm"></i>
              <span className="text-xs text-gray-300 whitespace-nowrap">Banka Havalesi</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}