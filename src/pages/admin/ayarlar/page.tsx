import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminGuard from '../../../components/feature/AdminGuard';
import { useSiteSettings } from '../../../hooks/useSiteSettings';

export default function AdminAyarlarPage() {
  const navigate = useNavigate();
  const { settings, loading, saveSettings } = useSiteSettings();
  const [localSettings, setLocalSettings] = useState(settings);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // settings yüklenince localSettings'i güncelle
  useState(() => {
    setLocalSettings(settings);
  });

  const handleSave = async () => {
    const result = await saveSettings(localSettings);
    if (result.success) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
  };

  const handleChange = (field: keyof typeof localSettings, value: string | number | boolean) => {
    setLocalSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: 'ri-dashboard-line', path: '/admin' },
    { name: 'Ürünler', icon: 'ri-shopping-bag-line', path: '/admin/urunler' },
    { name: 'Kategoriler', icon: 'ri-folder-line', path: '/admin/kategoriler' },
    { name: 'Siparişler', icon: 'ri-file-list-line', path: '/admin/siparisler' },
    { name: 'Sayfalar', icon: 'ri-pages-line', path: '/admin/sayfalar' },
    { name: 'Ayarlar', icon: 'ri-settings-line', path: '/admin/ayarlar' },
  ];

  if (loading) {
    return (
      <AdminGuard>
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
          <i className="ri-loader-4-line text-4xl text-teal-600 animate-spin"></i>
        </div>
      </AdminGuard>
    );
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gray-50">
        {/* Sidebar */}
        <aside className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 bg-white border-r border-gray-200`}>
          <div className="h-full px-3 py-4 overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between mb-8 px-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                  <i className="ri-admin-line text-white text-xl"></i>
                </div>
                <span className="text-xl font-bold text-gray-800">Admin Panel</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-700">
                <i className="ri-close-line text-2xl"></i>
              </button>
            </div>
            <nav className="space-y-2">
              {navItems.map(item => (
                <Link key={item.path} to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors whitespace-nowrap ${item.path === '/admin/ayarlar' ? 'bg-teal-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <i className={`${item.icon} text-xl w-6 h-6 flex items-center justify-center`}></i>
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-8 border-t border-gray-200 space-y-2">
              <Link to="/" className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap">
                <i className="ri-arrow-left-line text-xl"></i>
                <span className="font-medium text-sm">Siteye Dön</span>
              </Link>
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors whitespace-nowrap">
                <i className="ri-logout-box-line text-xl"></i>
                <span className="font-medium text-sm">Çıkış Yap</span>
              </button>
            </div>
          </div>
        </aside>

        {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}></div>}

        <div className="lg:ml-64">
          <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
            <div className="px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-500 hover:text-gray-700">
                  <i className="ri-menu-line text-2xl"></i>
                </button>
                <h1 className="text-2xl font-bold text-gray-800">Site Ayarları</h1>
              </div>
              <button onClick={handleSave}
                className="px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap">
                <i className="ri-save-line mr-2"></i>Kaydet
              </button>
            </div>
          </header>

          {showSuccess && (
            <div className="mx-4 mt-4 sm:mx-6 lg:mx-8">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                <i className="ri-checkbox-circle-line text-green-600 text-xl"></i>
                <span className="text-sm font-medium text-green-800">Ayarlar başarıyla kaydedildi!</span>
              </div>
            </div>
          )}
          {showError && (
            <div className="mx-4 mt-4 sm:mx-6 lg:mx-8">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                <i className="ri-error-warning-line text-red-600 text-xl"></i>
                <span className="text-sm font-medium text-red-800">Ayarlar kaydedilirken bir hata oluştu!</span>
              </div>
            </div>
          )}

          <main className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl space-y-6">

              {/* Bakım Modu */}
              <div className={`rounded-lg border-2 p-6 transition-all ${localSettings.maintenanceMode ? 'bg-orange-50 border-orange-400' : 'bg-white border-gray-200'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${localSettings.maintenanceMode ? 'bg-orange-500' : 'bg-gray-100'}`}>
                      <i className={`ri-tools-line text-2xl ${localSettings.maintenanceMode ? 'text-white' : 'text-gray-500'}`}></i>
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-lg font-bold text-gray-800">Bakım Modu</h2>
                        {localSettings.maintenanceMode && (
                          <span className="px-2.5 py-0.5 text-xs font-semibold bg-orange-500 text-white rounded-full whitespace-nowrap animate-pulse">AKTİF</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-0.5">
                        {localSettings.maintenanceMode ? 'Site şu anda bakım modunda.' : 'Bakım modunu açarak siteyi geçici olarak kapatabilirsiniz.'}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => handleChange('maintenanceMode', !localSettings.maintenanceMode)}
                    className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none cursor-pointer ${localSettings.maintenanceMode ? 'bg-orange-500' : 'bg-gray-300'}`}>
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform ${localSettings.maintenanceMode ? 'translate-x-8' : 'translate-x-1'}`} />
                  </button>
                </div>
              </div>

              {/* Fiyat Göster / Gizle */}
              <div className={`rounded-lg border-2 p-6 transition-all ${!localSettings.showPrices ? 'bg-red-50 border-red-300' : 'bg-white border-gray-200'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${!localSettings.showPrices ? 'bg-red-500' : 'bg-teal-100'}`}>
                      <i className={`ri-price-tag-3-line text-2xl ${!localSettings.showPrices ? 'text-white' : 'text-teal-600'}`}></i>
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-lg font-bold text-gray-800">Ürün Fiyatları</h2>
                        {!localSettings.showPrices ? (
                          <span className="px-2.5 py-0.5 text-xs font-semibold bg-red-500 text-white rounded-full whitespace-nowrap animate-pulse">GİZLİ</span>
                        ) : (
                          <span className="px-2.5 py-0.5 text-xs font-semibold bg-teal-500 text-white rounded-full whitespace-nowrap">GÖRÜNÜR</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-0.5">
                        {!localSettings.showPrices
                          ? 'Fiyatlar şu anda sitede gizleniyor. Müşteriler fiyat göremez.'
                          : 'Fiyatlar sitede herkese görünür durumda.'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleChange('showPrices', !localSettings.showPrices)}
                    className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none cursor-pointer ${localSettings.showPrices ? 'bg-teal-500' : 'bg-gray-300'}`}
                  >
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform ${localSettings.showPrices ? 'translate-x-8' : 'translate-x-1'}`} />
                  </button>
                </div>
              </div>

              {/* Logo */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                    <i className="ri-image-line text-teal-600 text-xl"></i>
                  </div>
                  <h2 className="text-lg font-bold text-gray-800">Logo Ayarları</h2>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Logo URL</label>
                  <input type="text" value={localSettings.logo} onChange={e => handleChange('logo', e.target.value)}
                    className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent" />
                </div>
                {localSettings.logo && (
                  <div className="mt-4 bg-gray-50 rounded-lg p-4 flex items-center justify-center">
                    <img src={localSettings.logo} alt="Logo" className="h-16 object-contain" />
                  </div>
                )}
              </div>

              {/* Site Bilgileri */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <i className="ri-information-line text-amber-600 text-xl"></i>
                  </div>
                  <h2 className="text-lg font-bold text-gray-800">Site Bilgileri</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Site Başlığı</label>
                    <input type="text" value={localSettings.siteTitle} onChange={e => handleChange('siteTitle', e.target.value)}
                      className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Site Açıklaması</label>
                    <textarea value={localSettings.siteDescription} onChange={e => handleChange('siteDescription', e.target.value)}
                      rows={3} className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none" />
                  </div>
                </div>
              </div>

              {/* İletişim */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <i className="ri-phone-line text-green-600 text-xl"></i>
                  </div>
                  <h2 className="text-lg font-bold text-gray-800">İletişim Bilgileri</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                    <input type="text" value={localSettings.phone} onChange={e => handleChange('phone', e.target.value)}
                      className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">E-posta</label>
                    <input type="email" value={localSettings.email} onChange={e => handleChange('email', e.target.value)}
                      className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Adres</label>
                    <textarea value={localSettings.address} onChange={e => handleChange('address', e.target.value)}
                      rows={3} className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none" />
                  </div>
                </div>
              </div>

              {/* Sosyal Medya */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                    <i className="ri-share-line text-pink-600 text-xl"></i>
                  </div>
                  <h2 className="text-lg font-bold text-gray-800">Sosyal Medya</h2>
                </div>
                <div className="space-y-4">
                  {[
                    { key: 'facebook', label: 'Facebook', icon: 'ri-facebook-fill', color: 'text-blue-600' },
                    { key: 'instagram', label: 'Instagram', icon: 'ri-instagram-fill', color: 'text-pink-600' },
                    { key: 'whatsapp', label: 'WhatsApp', icon: 'ri-whatsapp-fill', color: 'text-green-600' },
                  ].map(({ key, label, icon, color }) => (
                    <div key={key}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <i className={`${icon} ${color} mr-2`}></i>{label}
                      </label>
                      <input type="text" value={(localSettings as any)[key]} onChange={e => handleChange(key as any, e.target.value)}
                        className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent" />
                    </div>
                  ))}
                </div>
              </div>

              {/* E-ticaret */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <i className="ri-truck-line text-orange-600 text-xl"></i>
                  </div>
                  <h2 className="text-lg font-bold text-gray-800">E-ticaret Ayarları</h2>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ücretsiz Kargo Limiti (TL)</label>
                  <input type="number" value={localSettings.freeShippingLimit}
                    onChange={e => handleChange('freeShippingLimit', parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent" min="0" step="100" />
                  <p className="text-xs text-gray-500 mt-1">Bu tutarın üzerindeki siparişlerde kargo ücretsiz olacaktır</p>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <i className="ri-copyright-line text-gray-600 text-xl"></i>
                  </div>
                  <h2 className="text-lg font-bold text-gray-800">Footer Ayarları</h2>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Telif Hakkı Metni</label>
                  <input type="text" value={localSettings.footerCopyright} onChange={e => handleChange('footerCopyright', e.target.value)}
                    className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent" />
                </div>
              </div>

            </div>
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}
