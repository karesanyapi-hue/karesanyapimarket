import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useOrders } from '../../hooks/useOrders';
import { useProducts } from '../../hooks/useProducts';
import AdminGuard from '../../components/feature/AdminGuard';

interface Product {
  id: number;
  name: string;
  category: string;
  categorySlug: string;
  image: string;
  retailPrice: number;
  wholesalePrice: number;
  stock: number;
  unit: string;
}

interface CategoryStats {
  name: string;
  count: number;
  color: string;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { products, loading: productsLoading } = useProducts();
  const { orders, loading: ordersLoading, getOrderStats } = useOrders();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({ totalProducts: 0, totalCategories: 0, inStock: 0, outOfStock: 0 });
  const [lowStockProducts, setLowStockProducts] = useState<any[]>([]);
  const [categoryStats, setCategoryStats] = useState<any[]>([]);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  useEffect(() => {
    if (products.length > 0) {
      const totalProducts = products.length;
      const categories = new Set(products.map(p => p.category));
      const totalCategories = categories.size;
      const inStock = products.filter(p => p.stock > 0).length;
      const outOfStock = products.filter(p => p.stock === 0).length;
      const sortedByStock = [...products].filter(p => p.stock > 0).sort((a, b) => a.stock - b.stock).slice(0, 5);
      const categoryMap = new Map<string, number>();
      products.forEach(p => { categoryMap.set(p.category, (categoryMap.get(p.category) || 0) + 1); });
      const categoryColors = ['#14B8A6', '#F59E0B', '#EF4444', '#8B5CF6', '#3B82F6', '#EC4899'];
      const categoryStatsData = Array.from(categoryMap.entries()).map(([name, count], index) => ({ name, count, color: categoryColors[index % categoryColors.length] }));
      setStats({ totalProducts, totalCategories, inStock, outOfStock });
      setLowStockProducts(sortedByStock);
      setCategoryStats(categoryStatsData);
    }
  }, [products]);

  useEffect(() => {
    if (!ordersLoading && orders.length > 0) {
      const sorted = [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);
      setRecentOrders(sorted);
    }
  }, [orders, ordersLoading]);

  const orderStats = getOrderStats();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Teslim Edildi': return 'bg-green-100 text-green-700';
      case 'Kargoda': return 'bg-teal-100 text-teal-700';
      case 'Onaylandı': return 'bg-teal-100 text-teal-700';
      case 'Beklemede': return 'bg-amber-100 text-amber-700';
      case 'İptal': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (ordersLoading || productsLoading) {
    return (
      <AdminGuard>
        <div className="flex min-h-screen bg-gray-50 items-center justify-center">
          <div className="text-center">
            <i className="ri-loader-4-line text-4xl text-teal-600 animate-spin mb-4"></i>
            <p className="text-gray-600">Dashboard yükleniyor...</p>
          </div>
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
              {[
                { name: 'Dashboard', icon: 'ri-dashboard-line', path: '/admin' },
                { name: 'Ürünler', icon: 'ri-shopping-bag-line', path: '/admin/urunler' },
                { name: 'Kategoriler', icon: 'ri-folder-line', path: '/admin/kategoriler' },
                { name: 'Siparişler', icon: 'ri-shopping-cart-line', path: '/admin/siparisler' },
                { name: 'Sayfalar', icon: 'ri-file-text-line', path: '/admin/sayfalar' },
                { name: 'Ayarlar', icon: 'ri-settings-3-line', path: '/admin/ayarlar' },
              ].map(item => (
                <Link key={item.path} to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors whitespace-nowrap ${item.path === '/admin' ? 'bg-teal-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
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
                <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-gray-800">Admin</p>
                  <p className="text-xs text-gray-500">Yönetici</p>
                </div>
                <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                  <i className="ri-user-line text-white text-lg"></i>
                </div>
              </div>
            </div>
          </header>

          <main className="p-4 sm:p-6 lg:p-8">
            {/* Sipariş İstatistikleri */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
              {[
                { label: 'Toplam Sipariş', value: orderStats.totalOrders, icon: 'ri-shopping-cart-line', bg: 'bg-indigo-100', color: 'text-indigo-600' },
                { label: 'Bekleyen', value: orderStats.pending, icon: 'ri-time-line', bg: 'bg-amber-100', color: 'text-amber-600' },
                { label: 'Teslim Edildi', value: orderStats.delivered, icon: 'ri-checkbox-circle-line', bg: 'bg-green-100', color: 'text-green-600' },
                { label: 'İptal', value: orderStats.cancelled, icon: 'ri-close-circle-line', bg: 'bg-red-100', color: 'text-red-600' },
              ].map(stat => (
                <div key={stat.label} className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center mb-4`}>
                    <i className={`${stat.icon} ${stat.color} text-2xl`}></i>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</h3>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
              <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg p-6 border border-teal-600">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-money-dollar-circle-line text-white text-2xl"></i>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">₺{orderStats.totalRevenue.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</h3>
                <p className="text-sm text-teal-50">Toplam Ciro</p>
              </div>
            </div>

            {/* Ürün İstatistikleri */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { label: 'Toplam Ürün', value: stats.totalProducts, icon: 'ri-shopping-bag-line', bg: 'bg-teal-100', color: 'text-teal-600', badge: 'Toplam', badgeBg: 'bg-teal-50 text-teal-600' },
                { label: 'Kategori', value: stats.totalCategories, icon: 'ri-folder-line', bg: 'bg-purple-100', color: 'text-purple-600', badge: 'Aktif', badgeBg: 'bg-purple-50 text-purple-600' },
                { label: 'Stokta Olan', value: stats.inStock, icon: 'ri-checkbox-circle-line', bg: 'bg-green-100', color: 'text-green-600', badge: 'Stokta', badgeBg: 'bg-green-50 text-green-600' },
                { label: 'Stokta Olmayan', value: stats.outOfStock, icon: 'ri-close-circle-line', bg: 'bg-red-100', color: 'text-red-600', badge: 'Tükendi', badgeBg: 'bg-red-50 text-red-600' },
              ].map(stat => (
                <div key={stat.label} className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center`}>
                      <i className={`${stat.icon} ${stat.color} text-2xl`}></i>
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${stat.badgeBg}`}>{stat.badge}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</h3>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Son Siparişler */}
            <div className="bg-white rounded-lg border border-gray-200 mb-8">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                    <i className="ri-file-list-3-line text-teal-600 text-xl"></i>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">Son Siparişler</h2>
                    <p className="text-sm text-gray-600">En son gelen 5 sipariş</p>
                  </div>
                </div>
                <Link to="/admin/siparisler" className="text-sm font-medium text-teal-600 hover:text-teal-700 whitespace-nowrap">Tümünü Gör →</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      {['Sipariş No', 'Müşteri', 'Tutar', 'Durum', 'Tarih'].map(h => (
                        <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentOrders.map(order => (
                      <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-gray-800 whitespace-nowrap">{order.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <p className="text-sm font-medium text-gray-800">{order.customerName}</p>
                          <p className="text-xs text-gray-500">{order.customerEmail}</p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-bold text-gray-800">₺{order.totalAmount.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap ${getStatusColor(order.status)}`}>{order.status}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{new Date(order.date).toLocaleDateString('tr-TR')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {recentOrders.length === 0 && (
                <div className="text-center py-12">
                  <i className="ri-shopping-cart-line text-6xl text-gray-300 mb-4"></i>
                  <p className="text-gray-500">Henüz sipariş yok</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Düşük Stok */}
              <div className="bg-white rounded-lg border border-gray-200">
                <div className="p-6 border-b border-gray-200 flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <i className="ri-alert-line text-orange-600 text-xl"></i>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">Düşük Stoklu Ürünler</h2>
                    <p className="text-sm text-gray-600">En az stoklu 5 ürün</p>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  {lowStockProducts.map(product => (
                    <div key={product.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                      <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-800 truncate">{product.name}</h3>
                        <p className="text-xs text-gray-600">{product.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-orange-600">{product.stock} {product.unit}</p>
                        <p className="text-xs text-gray-500">Stok</p>
                      </div>
                    </div>
                  ))}
                  {lowStockProducts.length === 0 && (
                    <div className="text-center py-8">
                      <i className="ri-checkbox-circle-line text-4xl text-green-500 mb-2"></i>
                      <p className="text-sm text-gray-500">Tüm ürünler yeterli stokta</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Kategori Dağılımı */}
              <div className="bg-white rounded-lg border border-gray-200">
                <div className="p-6 border-b border-gray-200 flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <i className="ri-pie-chart-line text-purple-600 text-xl"></i>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">Kategori Dağılımı</h2>
                    <p className="text-sm text-gray-600">Kategorilere göre ürün sayısı</p>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  {categoryStats.map(category => (
                    <div key={category.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-800">{category.name}</span>
                        <span className="text-sm font-bold text-gray-800">{category.count} ürün</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="h-2 rounded-full transition-all"
                          style={{ width: `${(category.count / stats.totalProducts) * 100}%`, backgroundColor: category.color }}></div>
                      </div>
                    </div>
                  ))}
                  {categoryStats.length === 0 && (
                    <div className="text-center py-8">
                      <i className="ri-folder-line text-4xl text-gray-300 mb-2"></i>
                      <p className="text-sm text-gray-500">Henüz kategori yok</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Hızlı İşlemler */}
            <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Hızlı İşlemler</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { to: '/admin/urunler', bg: 'bg-teal-50 hover:bg-teal-100', iconBg: 'bg-teal-500', icon: 'ri-add-line', label: 'Yeni Ürün Ekle', textColor: 'text-teal-700' },
                  { to: '/admin/kategoriler', bg: 'bg-amber-50 hover:bg-amber-100', iconBg: 'bg-amber-500', icon: 'ri-folder-add-line', label: 'Kategori Ekle', textColor: 'text-amber-700' },
                  { to: '/admin/siparisler', bg: 'bg-teal-50 hover:bg-teal-100', iconBg: 'bg-teal-500', icon: 'ri-file-list-line', label: 'Siparişleri Gör', textColor: 'text-teal-700' },
                  { to: '/admin/ayarlar', bg: 'bg-gray-100 hover:bg-gray-200', iconBg: 'bg-gray-700', icon: 'ri-settings-line', label: 'Site Ayarları', textColor: 'text-gray-700' },
                ].map(item => (
                  <Link key={item.to} to={item.to}
                    className={`flex items-center gap-3 p-4 ${item.bg} rounded-lg transition-colors cursor-pointer`}>
                    <div className={`w-10 h-10 ${item.iconBg} rounded-lg flex items-center justify-center`}>
                      <i className={`${item.icon} text-white text-xl`}></i>
                    </div>
                    <span className={`text-sm font-medium ${item.textColor} whitespace-nowrap`}>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}