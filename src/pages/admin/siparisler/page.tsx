import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrders } from '../../../hooks/useOrders';
import AdminGuard from '../../../components/feature/AdminGuard';

interface OrderItem {
  productName: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  date: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: string;
  status: string;
  shippingAddress: string;
}

const statusOptions = ['Beklemede', 'Onaylandı', 'Kargoda', 'Teslim Edildi', 'İptal'];

const statusColors: { [key: string]: string } = {
  'Beklemede': 'bg-yellow-100 text-yellow-800',
  'Onaylandı': 'bg-blue-100 text-blue-800',
  'Kargoda': 'bg-purple-100 text-purple-800',
  'Teslim Edildi': 'bg-green-100 text-green-800',
  'İptal': 'bg-red-100 text-red-800'
};

export default function SiparislerPage() {
  const navigate = useNavigate();
  const { orders, loading, error, updateOrderStatus: updateStatus } = useOrders();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tümü');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'Tümü' || order.status === statusFilter;
    
    // Tarih filtresi
    let matchesDate = true;
    if (dateRange.start || dateRange.end) {
      const orderDate = new Date(order.date);
      if (dateRange.start) {
        matchesDate = matchesDate && orderDate >= new Date(dateRange.start);
      }
      if (dateRange.end) {
        matchesDate = matchesDate && orderDate <= new Date(dateRange.end + 'T23:59:59');
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    const result = await updateStatus(orderId, newStatus);
    if (result.success && selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(price);
  };

  const getStatusStats = () => {
    const stats: { [key: string]: number } = {
      'Tümü': orders.length
    };
    statusOptions.forEach(status => {
      stats[status] = orders.filter(o => o.status === status).length;
    });
    return stats;
  };

  const stats = getStatusStats();

  const getTotalRevenue = () => {
    return filteredOrders
      .filter(o => o.status !== 'İptal')
      .reduce((sum, order) => sum + order.totalAmount, 0);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  // Loading state
  if (loading) {
    return (
      <AdminGuard>
        <div className="flex min-h-screen bg-gray-50 items-center justify-center">
          <div className="text-center">
            <i className="ri-loader-4-line text-4xl text-teal-600 animate-spin mb-4"></i>
            <p className="text-gray-600">Siparişler yükleniyor...</p>
          </div>
        </div>
      </AdminGuard>
    );
  }

  // Error state
  if (error) {
    return (
      <AdminGuard>
        <div className="flex min-h-screen bg-gray-50 items-center justify-center">
          <div className="text-center">
            <i className="ri-error-warning-line text-4xl text-red-600 mb-4"></i>
            <p className="text-gray-800 font-semibold mb-2">Hata</p>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </AdminGuard>
    );
  }

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}>
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            {sidebarOpen && <h2 className="text-xl font-bold text-gray-900">Admin Panel</h2>}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              <i className={`ri-${sidebarOpen ? 'menu-fold' : 'menu-unfold'}-line text-xl`}></i>
            </button>
          </div>

          <nav className="flex-1 p-4">
            <a
              href="/admin"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors cursor-pointer ${
                window.location.pathname === '/admin'
                  ? 'bg-teal-50 text-teal-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <i className="ri-dashboard-line text-xl"></i>
              {sidebarOpen && <span className="font-medium whitespace-nowrap">Dashboard</span>}
            </a>
            <a
              href="/admin/siparisler"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors cursor-pointer ${
                window.location.pathname === '/admin/siparisler'
                  ? 'bg-teal-50 text-teal-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <i className="ri-shopping-cart-line text-xl"></i>
              {sidebarOpen && <span className="font-medium whitespace-nowrap">Siparişler</span>}
            </a>
            <a
              href="/admin/urunler"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors cursor-pointer ${
                window.location.pathname === '/admin/urunler'
                  ? 'bg-teal-50 text-teal-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <i className="ri-box-3-line text-xl"></i>
              {sidebarOpen && <span className="font-medium whitespace-nowrap">Ürünler</span>}
            </a>
            <a
              href="/admin/kategoriler"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors cursor-pointer ${
                window.location.pathname === '/admin/kategoriler'
                  ? 'bg-teal-50 text-teal-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <i className="ri-folder-line text-xl"></i>
              {sidebarOpen && <span className="font-medium whitespace-nowrap">Kategoriler</span>}
            </a>
            <a
              href="/admin/sayfalar"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors cursor-pointer ${
                window.location.pathname === '/admin/sayfalar'
                  ? 'bg-teal-50 text-teal-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <i className="ri-file-text-line text-xl"></i>
              {sidebarOpen && <span className="font-medium whitespace-nowrap">Sayfalar</span>}
            </a>
            <a
              href="/admin/ayarlar"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors cursor-pointer ${
                window.location.pathname === '/admin/ayarlar'
                  ? 'bg-teal-50 text-teal-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <i className="ri-settings-3-line text-xl"></i>
              {sidebarOpen && <span className="font-medium whitespace-nowrap">Ayarlar</span>}
            </a>
          </nav>

          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors w-full cursor-pointer"
            >
              <i className="ri-logout-box-line text-xl"></i>
              {sidebarOpen && <span className="font-medium whitespace-nowrap">Çıkış Yap</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white border-b border-gray-200 px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Sipariş Yönetimi</h1>
                <p className="text-sm text-gray-600 mt-1">Tüm siparişleri görüntüleyin ve yönetin</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-sm text-gray-600">Toplam Ciro</div>
                  <div className="text-xl font-bold text-teal-600">{formatPrice(getTotalRevenue())}</div>
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 p-8 overflow-auto">
            {/* İstatistik Kartları */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
              {[
                { label: 'Tümü', value: stats['Tümü'], icon: 'ri-shopping-bag-line', color: 'bg-blue-500' },
                { label: 'Beklemede', value: stats['Beklemede'], icon: 'ri-time-line', color: 'bg-yellow-500' },
                { label: 'Onaylandı', value: stats['Onaylandı'], icon: 'ri-checkbox-circle-line', color: 'bg-blue-500' },
                { label: 'Kargoda', value: stats['Kargoda'], icon: 'ri-truck-line', color: 'bg-purple-500' },
                { label: 'Teslim Edildi', value: stats['Teslim Edildi'], icon: 'ri-check-double-line', color: 'bg-green-500' },
                { label: 'İptal', value: stats['İptal'], icon: 'ri-close-circle-line', color: 'bg-red-500' }
              ].map((stat, index) => (
                <button
                  key={stat.label}
                  onClick={() => setStatusFilter(stat.label)}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    statusFilter === stat.label
                      ? 'border-teal-600 bg-teal-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`w-10 h-10 flex items-center justify-center ${stat.color} rounded-lg`}>
                      <i className={`${stat.icon} text-white text-xl`}></i>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value || 0}</div>
                  </div>
                  <div className="text-sm text-gray-600 text-left">{stat.label}</div>
                </button>
              ))}
            </div>

            {/* Filtreler */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></i>
                  <input
                    type="text"
                    placeholder="Sipariş no, müşteri adı veya email ile ara..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                  />
                </div>
                <div className="relative">
                  <i className="ri-calendar-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></i>
                  <input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                    placeholder="Başlangıç Tarihi"
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                  />
                </div>
                <div className="relative">
                  <i className="ri-calendar-check-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></i>
                  <input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                    placeholder="Bitiş Tarihi"
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>
              {(dateRange.start || dateRange.end) && (
                <button
                  onClick={() => setDateRange({ start: '', end: '' })}
                  className="mt-4 text-sm text-teal-600 hover:text-teal-700 font-medium cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-close-line"></i> Tarih Filtresini Temizle
                </button>
              )}
            </div>

            {/* Sipariş Tablosu */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                        Sipariş No
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                        Tarih
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                        Müşteri
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                        Ürünler
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                        Tutar
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                        Ödeme
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                        Durum
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                        İşlemler
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-medium text-gray-900">{order.id}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {formatDate(order.date)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{order.customerName}</div>
                          <div className="text-sm text-gray-500">{order.customerPhone}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {order.items.length} ürün
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-semibold text-gray-900">{formatPrice(order.totalAmount)}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {order.paymentMethod}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <select
                            value={order.status}
                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                            className={`px-3 py-1 rounded-full text-xs font-medium border-0 cursor-pointer ${statusColors[order.status]}`}
                          >
                            {statusOptions.map(status => (
                              <option key={status} value={status}>{status}</option>
                            ))}
                          </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => {
                              setSelectedOrder(order);
                              setShowDetailModal(true);
                            }}
                            className="text-teal-600 hover:text-teal-700 font-medium text-sm whitespace-nowrap cursor-pointer"
                          >
                            Detaylar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredOrders.length === 0 && (
                <div className="text-center py-12">
                  <i className="ri-shopping-cart-line text-6xl text-gray-300 mb-4"></i>
                  <p className="text-gray-500">Sipariş bulunamadı</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Detay Modal */}
      {showDetailModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-6 border-b border-gray-200 flex items-center justify-between z-10">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Sipariş Detayları</h2>
                <p className="text-gray-600 mt-1">{selectedOrder.id}</p>
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-2xl"></i>
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <i className="ri-user-line text-teal-600"></i>
                    Müşteri Bilgileri
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 flex items-center justify-center bg-white rounded-lg">
                        <i className="ri-user-3-line text-gray-400"></i>
                      </div>
                      <span className="text-gray-900 font-medium">{selectedOrder.customerName}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 flex items-center justify-center bg-white rounded-lg">
                        <i className="ri-mail-line text-gray-400"></i>
                      </div>
                      <span className="text-gray-600">{selectedOrder.customerEmail}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 flex items-center justify-center bg-white rounded-lg">
                        <i className="ri-phone-line text-gray-400"></i>
                      </div>
                      <span className="text-gray-600">{selectedOrder.customerPhone}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <i className="ri-file-list-line text-teal-600"></i>
                    Sipariş Bilgileri
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 flex items-center justify-center bg-white rounded-lg">
                        <i className="ri-calendar-line text-gray-400"></i>
                      </div>
                      <span className="text-gray-600">{formatDate(selectedOrder.date)}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 flex items-center justify-center bg-white rounded-lg">
                        <i className="ri-bank-card-line text-gray-400"></i>
                      </div>
                      <span className="text-gray-600">{selectedOrder.paymentMethod}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 flex items-center justify-center bg-white rounded-lg">
                        <i className="ri-price-tag-3-line text-gray-400"></i>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[selectedOrder.status]}`}>
                        {selectedOrder.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i className="ri-map-pin-line text-teal-600"></i>
                  Teslimat Adresi
                </h3>
                <div className="flex items-start gap-3 text-sm text-gray-600 bg-white p-4 rounded-lg">
                  <i className="ri-map-pin-2-fill text-teal-500 mt-0.5 text-lg"></i>
                  <span>{selectedOrder.shippingAddress}</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i className="ri-shopping-bag-line text-teal-600"></i>
                  Sipariş Ürünleri
                </h3>
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Ürün</th>
                        <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700">Adet</th>
                        <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700">Birim Fiyat</th>
                        <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700">Toplam</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {selectedOrder.items.map((item, index) => (
                        <tr key={index}>
                          <td className="px-4 py-3 text-sm text-gray-900">{item.productName}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 text-right">{item.quantity}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 text-right">{formatPrice(item.price)}</td>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">
                            {formatPrice(item.quantity * item.price)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-teal-50">
                      <tr>
                        <td colSpan={3} className="px-4 py-4 text-sm font-semibold text-gray-900 text-right">
                          Genel Toplam
                        </td>
                        <td className="px-4 py-4 text-lg font-bold text-teal-600 text-right">
                          {formatPrice(selectedOrder.totalAmount)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <i className="ri-refresh-line text-teal-600"></i>
                  Sipariş Durumunu Güncelle
                </h3>
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map(status => (
                    <button
                      key={status}
                      onClick={() => handleUpdateOrderStatus(selectedOrder.id, status)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                        selectedOrder.status === status
                          ? 'bg-teal-600 text-white shadow-md'
                          : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminGuard>
  );
}