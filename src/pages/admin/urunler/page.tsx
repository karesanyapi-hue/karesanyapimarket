import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminGuard from '../../../components/feature/AdminGuard';
import { supabase } from '../../../lib/supabase';

const UNITS = ['Adet', 'KG', 'Litre', 'Metre', 'm²', 'Paket', 'Kutu', 'Set', 'Rulo', 'Çift', 'Çuval', 'Ton', 'Palet'];

const navItems = [
  { name: 'Dashboard', icon: 'ri-dashboard-line', path: '/admin' },
  { name: 'Ürünler', icon: 'ri-shopping-bag-line', path: '/admin/urunler' },
  { name: 'Kategoriler', icon: 'ri-folder-line', path: '/admin/kategoriler' },
  { name: 'Siparişler', icon: 'ri-file-list-line', path: '/admin/siparisler' },
  { name: 'Sayfalar', icon: 'ri-pages-line', path: '/admin/sayfalar' },
  { name: 'Ayarlar', icon: 'ri-settings-line', path: '/admin/ayarlar' },
];

interface Product {
  id: number;
  name: string;
  category: string;
  category_slug: string;
  description: string;
  image: string;
  retail_price: number;
  wholesale_price: number;
  stock: number;
  unit: string;
  specs: string[];
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

export default function AdminProducts() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const toastRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Modal state — tek kaynak
  const [showAddModal, setShowAddModal] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);

  // Form state
  const [form, setForm] = useState({
    name: '', category: '', category_slug: '', description: '',
    image: '', retail_price: 0, wholesale_price: 0, stock: 0, unit: 'Adet',
    spec1: '', spec2: '', spec3: '', spec4: '',
  });

  const showToast = (msg: string, type: 'success' | 'error') => {
    if (toastRef.current) clearTimeout(toastRef.current);
    setToast({ msg, type });
    toastRef.current = setTimeout(() => setToast(null), 3500);
  };

  const loadData = async () => {
    setLoading(true);
    const [{ data: prods }, { data: cats }] = await Promise.all([
      supabase.from('products').select('*').order('id', { ascending: true }),
      supabase.from('categories').select('*').order('name', { ascending: true }),
    ]);
    setProducts(prods || []);
    setCategories(cats || []);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, []);

  const resetForm = () => setForm({
    name: '', category: '', category_slug: '', description: '',
    image: '', retail_price: 0, wholesale_price: 0, stock: 0, unit: 'Adet',
    spec1: '', spec2: '', spec3: '', spec4: '',
  });

  const openAdd = () => {
    resetForm();
    setShowAddModal(true);
  };

  const openEdit = (p: Product) => {
    const specs = p.specs || [];
    setForm({
      name: p.name || '',
      category: p.category || '',
      category_slug: p.category_slug || '',
      description: p.description || '',
      image: p.image || '',
      retail_price: p.retail_price || 0,
      wholesale_price: p.wholesale_price || 0,
      stock: p.stock || 0,
      unit: p.unit || 'Adet',
      spec1: specs[0] || '',
      spec2: specs[1] || '',
      spec3: specs[2] || '',
      spec4: specs[3] || '',
    });
    setEditProduct(p);
  };

  const openDelete = (p: Product) => {
    setDeleteProduct(p);
  };

  const handleCategoryChange = (slug: string) => {
    const cat = categories.find(c => c.slug === slug);
    setForm(f => ({ ...f, category_slug: slug, category: cat ? cat.name : '' }));
  };

  const handleSaveAdd = async () => {
    if (!form.name.trim()) { showToast('Ürün adı zorunludur.', 'error'); return; }
    if (!form.category_slug) { showToast('Kategori seçiniz.', 'error'); return; }
    setSaving(true);
    const specs = [form.spec1, form.spec2, form.spec3, form.spec4].filter(s => s.trim());
    const { error } = await supabase.from('products').insert([{
      name: form.name,
      category: form.category,
      category_slug: form.category_slug,
      description: form.description,
      image: form.image,
      retail_price: form.retail_price,
      wholesale_price: form.wholesale_price,
      stock: form.stock,
      unit: form.unit,
      specs,
    }]);
    setSaving(false);
    if (error) { showToast('Ürün eklenemedi: ' + error.message, 'error'); return; }
    showToast('Ürün başarıyla eklendi!', 'success');
    setShowAddModal(false);
    loadData();
  };

  const handleSaveEdit = async () => {
    if (!editProduct) return;
    if (!form.name.trim()) { showToast('Ürün adı zorunludur.', 'error'); return; }
    if (!form.category_slug) { showToast('Kategori seçiniz.', 'error'); return; }
    setSaving(true);
    const specs = [form.spec1, form.spec2, form.spec3, form.spec4].filter(s => s.trim());
    const { error } = await supabase.from('products').update({
      name: form.name,
      category: form.category,
      category_slug: form.category_slug,
      description: form.description,
      image: form.image,
      retail_price: form.retail_price,
      wholesale_price: form.wholesale_price,
      stock: form.stock,
      unit: form.unit,
      specs,
    }).eq('id', editProduct.id);
    setSaving(false);
    if (error) { showToast('Güncelleme başarısız: ' + error.message, 'error'); return; }
    showToast('Ürün başarıyla güncellendi!', 'success');
    setEditProduct(null);
    loadData();
  };

  const handleConfirmDelete = async () => {
    if (!deleteProduct) return;
    setSaving(true);
    const { error } = await supabase.from('products').delete().eq('id', deleteProduct.id);
    setSaving(false);
    if (error) { showToast('Silme başarısız: ' + error.message, 'error'); return; }
    showToast('Ürün silindi.', 'success');
    setDeleteProduct(null);
    loadData();
  };

  const filtered = products.filter(p => {
    const q = searchTerm.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    const matchCat = selectedCategory === 'all' || p.category_slug === selectedCategory;
    return matchSearch && matchCat;
  });

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gray-50">

        {/* Toast */}
        {toast && (
          <div className={`fixed top-6 right-6 z-[99999] flex items-center gap-3 px-5 py-3 rounded-xl shadow-xl text-white text-sm font-medium transition-all ${toast.type === 'success' ? 'bg-teal-500' : 'bg-red-500'}`}>
            <i className={`text-lg ${toast.type === 'success' ? 'ri-checkbox-circle-line' : 'ri-error-warning-line'}`}></i>
            {toast.msg}
          </div>
        )}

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
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-700 cursor-pointer">
                <i className="ri-close-line text-2xl"></i>
              </button>
            </div>
            <nav className="space-y-1">
              {navItems.map(item => (
                <Link key={item.path} to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors whitespace-nowrap ${item.path === '/admin/urunler' ? 'bg-teal-50 text-teal-600 font-semibold' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <i className={`${item.icon} text-xl`}></i>
                  <span className="text-sm">{item.name}</span>
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-6 border-t border-gray-200 space-y-1">
              <Link to="/" className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap">
                <i className="ri-arrow-left-line text-xl"></i>
                <span className="text-sm font-medium">Siteye Dön</span>
              </Link>
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
                <i className="ri-logout-box-line text-xl"></i>
                <span className="text-sm font-medium">Çıkış Yap</span>
              </button>
            </div>
          </div>
        </aside>

        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
        )}

        {/* Main */}
        <div className="lg:ml-64">
          <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
            <div className="px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-500 hover:text-gray-700 cursor-pointer">
                  <i className="ri-menu-line text-2xl"></i>
                </button>
                <h1 className="text-2xl font-bold text-gray-800">Ürün Yönetimi</h1>
              </div>
              <button
                onClick={openAdd}
                className="flex items-center gap-2 px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors whitespace-nowrap cursor-pointer text-sm font-medium"
              >
                <i className="ri-add-line"></i>
                Yeni Ürün
              </button>
            </div>
          </header>

          <main className="p-4 sm:p-6 lg:p-8">
            {/* Filtreler */}
            <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ara</label>
                  <div className="relative">
                    <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      placeholder="Ürün adı veya kategori ara..."
                      className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                  <select
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                  >
                    <option value="all">Tüm Kategoriler</option>
                    {categories.map(cat => <option key={cat.slug} value={cat.slug}>{cat.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                <span className="text-gray-600">Toplam: <strong>{filtered.length}</strong> ürün</span>
                <span className="text-green-600 flex items-center gap-1"><i className="ri-checkbox-circle-fill"></i><strong>{filtered.filter(p => p.stock >= 10).length}</strong> Stokta</span>
                <span className="text-yellow-600 flex items-center gap-1"><i className="ri-error-warning-fill"></i><strong>{filtered.filter(p => p.stock > 0 && p.stock < 10).length}</strong> Az Stok</span>
                <span className="text-red-600 flex items-center gap-1"><i className="ri-close-circle-fill"></i><strong>{filtered.filter(p => p.stock === 0).length}</strong> Tükendi</span>
              </div>
            </div>

            {/* Tablo */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <i className="ri-loader-4-line text-4xl text-teal-600 animate-spin"></i>
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">ID</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Ürün</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Kategori</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Perakende</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Toptan</th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Stok</th>
                        <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">İşlemler</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filtered.map(product => {
                        const stockColor = product.stock === 0
                          ? 'bg-red-100 text-red-700'
                          : product.stock < 10
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700';
                        const stockLabel = product.stock === 0 ? 'Tükendi' : product.stock < 10 ? 'Az Stok' : 'Stokta';
                        return (
                          <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3 text-sm text-gray-500">#{product.id}</td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                {product.image && (
                                  <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded-lg shrink-0" />
                                )}
                                <span className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{product.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">{product.category}</span>
                            </td>
                            <td className="px-4 py-3 text-sm font-bold text-gray-900">{Number(product.retail_price).toLocaleString('tr-TR')} ₺</td>
                            <td className="px-4 py-3 text-sm font-bold text-teal-600">{Number(product.wholesale_price).toLocaleString('tr-TR')} ₺</td>
                            <td className="px-4 py-3">
                              <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${stockColor}`}>
                                {product.stock} {product.unit} — {stockLabel}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  onClick={() => openEdit(product)}
                                  title="Düzenle"
                                  className="w-9 h-9 flex items-center justify-center text-teal-600 hover:bg-teal-50 rounded-lg transition-colors cursor-pointer"
                                >
                                  <i className="ri-edit-line text-lg"></i>
                                </button>
                                <button
                                  onClick={() => openDelete(product)}
                                  title="Sil"
                                  className="w-9 h-9 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                >
                                  <i className="ri-delete-bin-line text-lg"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                {filtered.length === 0 && !loading && (
                  <div className="text-center py-16">
                    <i className="ri-shopping-bag-line text-5xl text-gray-300 mb-3 block"></i>
                    <p className="text-gray-500 text-sm">Ürün bulunamadı</p>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>

        {/* ── Yeni Ürün Modal ── */}
        {showAddModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div style={{ background: '#fff', borderRadius: '12px', width: '100%', maxWidth: '640px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-800">Yeni Ürün Ekle</h2>
                <button onClick={() => setShowAddModal(false)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer">
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              <div style={{ overflowY: 'auto', flex: 1, padding: '1.5rem' }}>
                <ProductForm form={form} setForm={setForm} categories={categories} onCategoryChange={handleCategoryChange} />
              </div>
              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-end gap-3 rounded-b-xl">
                <button onClick={() => setShowAddModal(false)} className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer">İptal</button>
                <button onClick={handleSaveAdd} disabled={saving} className="px-5 py-2 text-sm bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer font-medium">
                  {saving ? 'Kaydediliyor...' : 'Ürün Ekle'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Düzenle Modal ── */}
        {editProduct !== null && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div style={{ background: '#fff', borderRadius: '12px', width: '100%', maxWidth: '640px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-800">Düzenle: {editProduct.name}</h2>
                <button onClick={() => setEditProduct(null)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer">
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              <div style={{ overflowY: 'auto', flex: 1, padding: '1.5rem' }}>
                <ProductForm form={form} setForm={setForm} categories={categories} onCategoryChange={handleCategoryChange} />
              </div>
              <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex items-center justify-end gap-3 rounded-b-xl">
                <button onClick={() => setEditProduct(null)} className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer">İptal</button>
                <button onClick={handleSaveEdit} disabled={saving} className="px-5 py-2 text-sm bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer font-medium">
                  {saving ? 'Kaydediliyor...' : 'Kaydet'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Sil Dialog ── */}
        {deleteProduct !== null && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div style={{ background: '#fff', borderRadius: '12px', width: '100%', maxWidth: '420px', padding: '1.5rem', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-alert-line text-red-600 text-2xl"></i>
              </div>
              <h2 className="text-lg font-bold text-gray-800 text-center mb-1">Ürünü Sil</h2>
              <p className="text-gray-500 text-sm text-center mb-5">
                <strong className="text-gray-800">{deleteProduct.name}</strong> ürününü silmek istediğinize emin misiniz? Bu işlem geri alınamaz.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteProduct(null)} className="flex-1 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer">İptal</button>
                <button onClick={handleConfirmDelete} disabled={saving} className="flex-1 px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors whitespace-nowrap cursor-pointer font-medium disabled:opacity-50">
                  {saving ? 'Siliniyor...' : 'Evet, Sil'}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </AdminGuard>
  );
}

interface FormProps {
  form: {
    name: string; category: string; category_slug: string; description: string;
    image: string; retail_price: number; wholesale_price: number; stock: number;
    unit: string; spec1: string; spec2: string; spec3: string; spec4: string;
  };
  setForm: (f: any) => void;
  categories: Category[];
  onCategoryChange: (slug: string) => void;
}

function ProductForm({ form, setForm, categories, onCategoryChange }: FormProps) {
  const set = (key: string, val: any) => setForm((f: any) => ({ ...f, [key]: val }));
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Ürün Adı *</label>
        <input type="text" value={form.name} onChange={e => set('name', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
          placeholder="Ürün adını girin" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Kategori *</label>
        <select value={form.category_slug} onChange={e => onCategoryChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm">
          <option value="">Kategori seçin</option>
          {categories.map(cat => <option key={cat.slug} value={cat.slug}>{cat.name}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama</label>
        <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
          placeholder="Ürün açıklaması" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Perakende Fiyat (₺)</label>
          <input type="number" value={form.retail_price} onChange={e => set('retail_price', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm" min="0" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Toptan Fiyat (₺)</label>
          <input type="number" value={form.wholesale_price} onChange={e => set('wholesale_price', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm" min="0" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Stok</label>
          <input type="number" value={form.stock} onChange={e => set('stock', parseInt(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm" min="0" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Birim</label>
          <select value={form.unit} onChange={e => set('unit', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm">
            {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Resim URL</label>
        <input type="text" value={form.image} onChange={e => set('image', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
          placeholder="https://..." />
        {form.image && (
          <img src={form.image} alt="Önizleme" className="mt-2 w-24 h-24 object-cover rounded-lg border border-gray-200"
            onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
        )}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Özellikler</label>
        {(['spec1', 'spec2', 'spec3', 'spec4'] as const).map((key, i) => (
          <input key={key} type="text" value={form[key]} onChange={e => set(key, e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm mb-2"
            placeholder={`Özellik ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}
