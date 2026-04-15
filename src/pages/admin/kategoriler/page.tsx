import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminGuard from '../../../components/feature/AdminGuard';
import { useCategories } from '../../../hooks/useCategories';

const remixIcons = [
  'ri-pencil-line', 'ri-brush-line', 'ri-restaurant-line', 'ri-cup-line',
  'ri-computer-line', 'ri-shopping-bag-line', 'ri-t-shirt-line', 'ri-book-line',
  'ri-home-line', 'ri-car-line', 'ri-heart-pulse-line', 'ri-basketball-line',
  'ri-building-line', 'ri-tools-line', 'ri-hammer-line', 'ri-water-flash-line',
  'ri-flashlight-line', 'ri-paint-brush-line',
];

const colorOptions = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
  '#EC4899', '#14B8A6', '#F97316', '#06B6D4', '#84CC16',
];

export default function KategorilerPage() {
  const navigate = useNavigate();
  const { categories, loading, createCategory, updateCategory, deleteCategory } = useCategories();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<any | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [formData, setFormData] = useState({
    name: '', slug: '', description: '', icon: 'ri-shopping-bag-line', color: '#3B82F6',
  });

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cat.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    let result;
    if (editingCategory) {
      result = await updateCategory(editingCategory.id, formData);
    } else {
      result = await createCategory({ ...formData, productCount: 0 });
    }
    setSaving(false);
    if (result && result.success) {
      showToast(editingCategory ? 'Kategori başarıyla güncellendi!' : 'Kategori başarıyla eklendi!', 'success');
      setShowModal(false);
      setEditingCategory(null);
      setFormData({ name: '', slug: '', description: '', icon: 'ri-shopping-bag-line', color: '#3B82F6' });
    } else {
      showToast('İşlem başarısız. Lütfen tekrar deneyin.', 'error');
    }
  };

  const handleEdit = (category: any) => {
    setEditingCategory(category);
    setFormData({ name: category.name, slug: category.slug, description: category.description, icon: category.icon, color: category.color });
    setShowModal(true);
  };

  const handleDelete = async () => {
    if (deletingCategory) {
      const result = await deleteCategory(deletingCategory.id);
      if (result && result.success) {
        showToast('Kategori başarıyla silindi.', 'success');
        setShowDeleteDialog(false);
        setDeletingCategory(null);
      } else {
        showToast('Kategori silinemedi. Lütfen tekrar deneyin.', 'error');
      }
    }
  };

  const generateSlug = (name: string) => {
    const turkishMap: { [key: string]: string } = {
      'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u',
      'Ç': 'c', 'Ğ': 'g', 'İ': 'i', 'Ö': 'o', 'Ş': 's', 'Ü': 'u',
    };
    return name.split('').map(c => turkishMap[c] || c).join('')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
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

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gray-50">
        {/* Toast Bildirimi */}
        {toast && (
          <div className={`fixed top-6 right-6 z-[100] flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium transition-all ${toast.type === 'success' ? 'bg-teal-500' : 'bg-red-500'}`}>
            <i className={`text-lg ${toast.type === 'success' ? 'ri-checkbox-circle-line' : 'ri-error-warning-line'}`}></i>
            {toast.message}
          </div>
        )}

        {/* Sidebar */}
        <aside className="fixed top-0 left-0 z-40 w-64 h-screen lg:translate-x-0 -translate-x-full bg-white border-r border-gray-200">
          <div className="h-full px-3 py-4 overflow-y-auto flex flex-col">
            <div className="flex items-center gap-3 mb-8 px-3">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                <i className="ri-admin-line text-white text-xl"></i>
              </div>
              <span className="text-xl font-bold text-gray-800">Admin Panel</span>
            </div>
            <nav className="space-y-2">
              {navItems.map(item => (
                <Link key={item.path} to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors whitespace-nowrap ${item.path === '/admin/kategoriler' ? 'bg-teal-50 text-teal-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <i className={`${item.icon} text-xl`}></i>
                  <span className="font-medium text-sm">{item.name}</span>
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

        <div className="lg:ml-64">
          <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
            <div className="px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-800">Kategori Yönetimi</h1>
              <button onClick={() => { setEditingCategory(null); setFormData({ name: '', slug: '', description: '', icon: 'ri-shopping-bag-line', color: '#3B82F6' }); setShowModal(true); }}
                className="bg-teal-600 text-white px-5 py-2.5 rounded-lg hover:bg-teal-700 transition-colors flex items-center gap-2 whitespace-nowrap">
                <i className="ri-add-line text-xl"></i>
                Yeni Kategori
              </button>
            </div>
          </header>

          <main className="p-4 sm:p-6 lg:p-8">
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
              <div className="relative">
                <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></i>
                <input type="text" placeholder="Kategori ara..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm" />
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <i className="ri-loader-4-line text-4xl text-teal-600 animate-spin"></i>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCategories.map(category => (
                  <div key={category.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${category.color}20` }}>
                        <i className={`${category.icon} text-2xl`} style={{ color: category.color }}></i>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(category)}
                          className="w-9 h-9 flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer">
                          <i className="ri-edit-line text-lg"></i>
                        </button>
                        <button onClick={() => { setDeletingCategory(category); setShowDeleteDialog(true); }}
                          className="w-9 h-9 flex items-center justify-center text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer">
                          <i className="ri-delete-bin-line text-lg"></i>
                        </button>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-sm text-gray-500">/{category.slug}</span>
                      <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap">
                        {category.productCount} Ürün
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && filteredCategories.length === 0 && (
              <div className="text-center py-12">
                <i className="ri-folder-open-line text-6xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">Kategori bulunamadı</p>
              </div>
            )}
          </main>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">{editingCategory ? 'Kategori Düzenle' : 'Yeni Kategori Ekle'}</h2>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kategori Adı</label>
                  <input type="text" required value={formData.name}
                    onChange={e => { setFormData({ ...formData, name: e.target.value }); if (!editingCategory) setFormData(prev => ({ ...prev, name: e.target.value, slug: generateSlug(e.target.value) })); }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm" placeholder="Örn: Kırtasiye" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Slug (URL)</label>
                  <input type="text" required value={formData.slug} onChange={e => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm" placeholder="kirtasiye" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Açıklama</label>
                  <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}
                    rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">İkon Seçin</label>
                  <div className="grid grid-cols-6 gap-3">
                    {remixIcons.map(icon => (
                      <button key={icon} type="button" onClick={() => setFormData({ ...formData, icon })}
                        className={`w-12 h-12 flex items-center justify-center rounded-lg border-2 transition-all cursor-pointer ${formData.icon === icon ? 'border-teal-600 bg-teal-50' : 'border-gray-200 hover:border-gray-300'}`}>
                        <i className={`${icon} text-xl text-gray-700`}></i>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Renk Seçin</label>
                  <div className="grid grid-cols-10 gap-3">
                    {colorOptions.map(color => (
                      <button key={color} type="button" onClick={() => setFormData({ ...formData, color })}
                        className={`w-10 h-10 rounded-lg border-2 transition-all cursor-pointer ${formData.color === color ? 'border-gray-900 scale-110' : 'border-gray-200'}`}
                        style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => { setShowModal(false); setEditingCategory(null); }}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">İptal</button>
                  <button type="submit" disabled={saving}
                    className="flex-1 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap disabled:opacity-50">
                    {saving ? 'Kaydediliyor...' : (editingCategory ? 'Güncelle' : 'Ekle')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Dialog */}
        {showDeleteDialog && deletingCategory && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-error-warning-line text-3xl text-red-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Kategoriyi Sil</h3>
              <p className="text-gray-600 text-center mb-6">
                <strong>{deletingCategory.name}</strong> kategorisini silmek istediğinize emin misiniz?
                {deletingCategory.productCount > 0 && (
                  <span className="block mt-2 text-red-600 font-medium">Bu kategoride {deletingCategory.productCount} ürün bulunuyor!</span>
                )}
              </p>
              <div className="flex gap-3">
                <button onClick={() => { setShowDeleteDialog(false); setDeletingCategory(null); }}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap">İptal</button>
                <button onClick={handleDelete}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap">Sil</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminGuard>
  );
}
